/* Drafting only. This tool never authenticates, writes to GitHub, or uploads input. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const feed = new URL("brotr-announcements.json",location.href);
  const i18n=window.BROTRI18N, langs=i18n.meta.map(x=>x[0]);
  const english={"BROTR · YAYIN MASASI":"BROTR · PUBLISHING DESK","Duyuru hazırla":"Draft an announcement","Yayın Masası | BROTR":"Publishing Desk | BROTR","Burada taslağı hazırla ve önizle. Siteye yazma ve yayımlama işlemi yalnızca yetkili GitHub hesabıyla yapılır. Bu sayfa şifre veya erişim anahtarı istemez.":"Draft and preview your announcement here. Only an authorized GitHub account can change or publish the site. This page never asks for a password or access token.","Türkçe ve İngilizce duyuruyu yaz,":"Write the announcement in all supported languages, then click","Yayın metnini hazırla":"Prepare the announcement","düğmesine bas.":".","Hazırlanan dosyayı kopyala ve":"Copy the prepared file and choose","GitHub’da duyuru dosyasını aç":"Open announcement file on GitHub","bağlantısını kullan.":".","GitHub’da":"On GitHub, sign in as","hesabınla mevcut dosyanın tamamını kopyaladığın içerikle değiştir.":"and replace the entire file with the copied contents. Select","ile kaydedince GitHub Pages siteyi günceller.":"to save and update the website.","1 · Duyuru":"1 · Announcement","Ne yapmak istiyorsun?":"What would you like to do?","Yeni duyuru":"New announcement","Gösterilecek yayın tarihi ve saati (Türkiye)":"Displayed date and time (Türkiye)","Bağlantı (isteğe bağlı, HTTPS)":"Link (optional, HTTPS)","Bu tarih sıralama içindir; zamanlanmış yayın değildir. GitHub’da kaydettiğinde yayıma girer.":"This date controls display order, not scheduled publishing. Your post goes live after you save it on GitHub.","Başlık":"Title","Kısa özet":"Short summary","Tam duyuru":"Full announcement","2 · Önizle ve yayımla":"2 · Preview and publish","Yayın önizlemesi":"Publication preview","GitHub’a yapıştırılacak dosyanın tamamı":"Full file contents to paste on GitHub","Dosya içeriğini kopyala":"Copy file contents","GitHub’da duyuru dosyasını aç ↗":"Open announcement file on GitHub ↗","Sitenin diğer bölümlerini düzenle":"Edit the rest of the website","Metinler, görünüm ve bölüm düzeni için kendi GitHub hesabınla ana site dosyasını açabilirsin.":"Use your own GitHub account to edit the site's text, appearance, and section layout.","Ana site dosyasını GitHub’da düzenle ↗":"Edit the main site file on GitHub ↗","Canlı duyuruları aç":"Open live announcements","Güncel duyuru dosyası okunuyor…":"Reading the current announcement file…","Taslak hazır. Henüz yayımlanmadı.":"Draft ready. It has not been published.","Bu duyuru siz düzenlerken değişmiş. Taslağını kopyala, sayfayı yenile ve güncel sürümden devam et.":"This announcement changed while you were editing it. Copy your draft, refresh, and continue from the latest version.","Bağlantı, kullanıcı adı veya parola içermeyen geçerli bir HTTPS adresi olmalı.":"Enter a valid HTTPS link without a username or password.","Geçerli bir tarih ve saat gir.":"Enter a valid date and time.","İki dilde de başlık, özet ve tam metin gerekli.":"A title, summary, and full announcement are required in every language.","Başlık, özet veya tam metin belirtilen sınırın dışında.":"The title, summary, or full announcement exceeds its length limit.","Güncel duyuru dosyası okunamadı. Eski duyuruları korumak için yeni dosya hazırlanmadı.":"The current announcement file could not be read. No new file was generated, so past announcements are safe.","Dosya hazırlanamadı. Mevcut duyurular değiştirilmedi.":"The file could not be generated. Existing announcements were not changed.","Kopyalandı. Şimdi GitHub’daki duyuru dosyasına yapıştır.":"Copied. Paste the contents into the announcement file on GitHub.","Metin seçildi. Ctrl+C ile kopyalayabilirsin.":"Text selected. Press Ctrl+C to copy it.","Duyuru listesi şu an okunamadı. Hazırlamayı tekrar deneyebilirsin.":"The announcement list could not be read. You can try preparing the file again.","Her dilde başlık, özet ve tam duyuru gerekli.":"A title, summary, and full announcement are required in every language."};
  const deskLang=$("desk-language");i18n.options(deskLang);
  const parts = ["title","summary","body"];
  const labels={title:["Title","Başlık"],summary:["Short summary","Kısa özet"],body:["Full announcement","Tam duyuru"]};
  for(const lang of langs){
    const field=document.createElement("fieldset");field.className="locale";
    const name=document.createElement("legend");name.lang=lang;name.dataset.localeAutonym="";name.textContent=i18n.name(lang);field.append(name);
    for(const part of parts){const label=document.createElement("label"), caption=document.createElement("span");
      caption.dataset.i18nKey=labels[part][0];caption.dataset.i18nTr=labels[part][1];caption.textContent=labels[part][0];
      const control=document.createElement(part==="title"?"input":"textarea");control.id=lang+"-"+part;control.required=true;control.maxLength={title:96,summary:240,body:6500}[part];if(part!=="title")control.rows=part==="summary"?2:6;
      control.lang=lang;label.append(caption,control);field.append(label);
    }
    $("desk-fields").append(field);
  }
  async function setDesk(code,save){const active=await i18n.use(code,save);if(active){deskLang.value=active;if(lastCatalog)setOptions(lastCatalog,true);}}
  deskLang.addEventListener("change",()=>setDesk(deskLang.value,true));
  const picker = $("post-pick");
  let baseline = new Map(), lastCatalog=null;
  let prepared = null;
  let preparing = false;
  const write=(id,text)=>{
    const node=$(id);
    if(!text){delete node.dataset.i18nKey;delete node.dataset.i18nTr;node.textContent="";return;}
    const key=english[text]||text;node.dataset.i18nKey=key;node.dataset.i18nTr=text;node.textContent=i18n.t(key,text);
  };
  const message=(text,failed=false)=>{write("status",text);$("status").dataset.error=String(failed);};
  const utc3 = (utc) => new Date(new Date(utc).getTime() + 10800000).toISOString().slice(0,16);
  $("date").value=utc3(Date.now());
  const clearResult=()=>{prepared=null;$("result").hidden=true;$("output").value="";write("copy-status","");};
  const setOptions=(current,keep=false)=>{
    const selected=picker.value;lastCatalog=current;
    baseline=new Map(current.posts.map(x=>[x.id,x]));
    while (picker.options.length > 1) picker.remove(1);
    for (const item of [...current.posts].sort((a,b)=>b.date.localeCompare(a.date))) {
      const option=document.createElement("option");
      option.value=item.id;
      const chosen=i18n.current;option.textContent=item[chosen].title+" · "+new Date(item.date).toLocaleDateString(i18n.locale(chosen),{timeZone:"Europe/Istanbul"});
      picker.append(option);
    }
    if(keep&&baseline.has(selected))picker.value=selected;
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
      const record={id:key || "news-"+crypto.randomUUID(),date:prev && date===utc3(prev.date) ? prev.date : zoneDate.toISOString(),link:$("link").value,...Object.fromEntries(langs.map(lang=>[lang,{}]))};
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
      const errors={STALE:"Bu duyuru siz düzenlerken değişmiş. Taslağını kopyala, sayfayı yenile ve güncel sürümden devam et.",INVALID_LINK:"Bağlantı, kullanıcı adı veya parola içermeyen geçerli bir HTTPS adresi olmalı.",INVALID_DATE:"Geçerli bir tarih ve saat gir.",TEXT_REQUIRED:"Her dilde başlık, özet ve tam duyuru gerekli.",TEXT_LENGTH:"Başlık, özet veya tam metin belirtilen sınırın dışında.",READ_FAILED:"Güncel duyuru dosyası okunamadı. Eski duyuruları korumak için yeni dosya hazırlanmadı."};
      message(errors[e.message] || "Dosya hazırlanamadı. Mevcut duyurular değiştirilmedi.",true);
    } finally {preparing=false;$("generate").disabled=false;}
  });
  $("copy").addEventListener("click",async()=>{
    if (!prepared) return;
    try {
      await navigator.clipboard.writeText(prepared);
      write("copy-status","Kopyalandı. Şimdi GitHub’daki duyuru dosyasına yapıştır.");
    } catch {
      $("output").focus();$("output").select();
      write("copy-status","Metin seçildi. Ctrl+C ile kopyalayabilirsin.");
    }
  });
  setDesk(i18n.selectInitial(),false);
  BROTRNews.read(feed).then(setOptions).catch(()=>message("Duyuru listesi şu an okunamadı. Hazırlamayı tekrar deneyebilirsin.",true));
})();
