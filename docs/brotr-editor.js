/* Drafting only. This tool never authenticates, writes to GitHub, or uploads input. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const feed = new URL("brotr-announcements.json",location.href);
  const langs = ["tr","en"];
  const parts = ["title","summary","body"];
  const picker = $("post-pick");
  let baseline = new Map();
  let prepared = null;
  let preparing = false;
  const message = (text,failed=false) => {
    const node=$("status");
    node.textContent=text;
    node.dataset.error=String(failed);
  };
  const utc3 = (utc) => new Date(new Date(utc).getTime() + 10800000).toISOString().slice(0,16);
  $("date").value=utc3(Date.now());
  const clearResult = () => {prepared=null;$("result").hidden=true;$("output").value="";$("copy-status").textContent="";};
  const setOptions = (current) => {
    baseline=new Map(current.posts.map(x=>[x.id,x]));
    while (picker.options.length > 1) picker.remove(1);
    for (const item of [...current.posts].sort((a,b)=>b.date.localeCompare(a.date))) {
      const option=document.createElement("option");
      option.value=item.id;
      option.textContent=item.tr.title+" · "+new Date(item.date).toLocaleDateString("tr-TR",{timeZone:"Europe/Istanbul"});
      picker.append(option);
    }
  };
  function prepareView(entry, catalog) {
    const area=$("preview");
    area.replaceChildren();
    for (const lang of langs) {
      const panel=document.createElement("div");
      panel.className="panel";
      panel.lang=lang;
      const title=document.createElement("h3");
      title.textContent=entry[lang].title;
      const intro=document.createElement("p");
      intro.textContent=entry[lang].summary;
      const body=document.createElement("p");
      body.className="full-text";
      body.textContent=entry[lang].body;
      panel.append(title,intro,body);
      area.append(panel);
    }
    prepared=JSON.stringify(catalog,null,2)+"\n";
    $("output").value=prepared;
    $("result").hidden=false;
    $("result").scrollIntoView({block:"start"});
  }
  $("compose").addEventListener("input",clearResult);
  picker.addEventListener("change",()=>{
    clearResult();
    const entry=baseline.get(picker.value);
    for (const lang of langs) for (const part of parts) $(lang+"-"+part).value=entry?.[lang]?.[part] || "";
    $("date").value=utc3(entry?.date ?? Date.now());
    $("link").value=entry?.link || "";
    message("");
  });
  $("compose").addEventListener("submit",async event=>{
    event.preventDefault();
    if (preparing) return;
    clearResult();preparing=true;$("generate").disabled=true;
    message("Güncel duyuru dosyası okunuyor…");
    try {
      const key=picker.value;
      const latest=await BROTRNews.read(feed);
      const current=latest.posts.find(row=>row.id===key);
      const prev=key ? baseline.get(key) : null;
      if (key && (!current || JSON.stringify(current)!==JSON.stringify(prev))) throw new Error("STALE");
      const date=$("date").value;
      const zoneDate=new Date(date+"+03:00");
      if (!Number.isFinite(zoneDate.getTime())) throw new Error("INVALID_DATE");
      const record={id:key || "news-"+crypto.randomUUID(),date:prev && date===utc3(prev.date) ? prev.date : zoneDate.toISOString(),link:$("link").value,tr:{},en:{}};
      for (const lang of langs) for (const part of parts) record[lang][part]=$(lang+"-"+part).value;
      const safe=BROTRNews.post(record);
      const list=key ? latest.posts.map(x=>x.id===key ? safe : x) : [...latest.posts,safe];
      const data=BROTRNews.catalog({version:1,posts:list});
      const place=key;
      setOptions(latest);
      picker.value=place;
      prepareView(safe,data);
      message("Taslak hazır. Henüz yayımlanmadı.");
    } catch(e) {
      const errors={STALE:"Bu duyuru siz düzenlerken değişmiş. Taslağını kopyala, sayfayı yenile ve güncel sürümden devam et.",INVALID_LINK:"Bağlantı, kullanıcı adı veya parola içermeyen geçerli bir HTTPS adresi olmalı.",INVALID_DATE:"Geçerli bir tarih ve saat gir.",TEXT_REQUIRED:"İki dilde de başlık, özet ve tam metin gerekli.",TEXT_LENGTH:"Başlık, özet veya tam metin belirtilen sınırın dışında.",READ_FAILED:"Güncel duyuru dosyası okunamadı. Eski duyuruları korumak için yeni dosya hazırlanmadı."};
      message(errors[e.message] || "Dosya hazırlanamadı. Mevcut duyurular değiştirilmedi.",true);
    } finally {preparing=false;$("generate").disabled=false;}
  });
  $("copy").addEventListener("click",async()=>{
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      $("copy-status").textContent="Kopyalandı. Şimdi GitHub’daki duyuru dosyasına yapıştır.";
    } catch {
      $("output").focus();$("output").select();
      $("copy-status").textContent="Metin seçildi. Ctrl+C ile kopyalayabilirsin.";
    }
  });
  BROTRNews.read(feed).then(setOptions).catch(()=>message("Duyuru listesi şu an okunamadı. Hazırlamayı tekrar deneyebilirsin.",true));
})();
