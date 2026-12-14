/* BROTR first-party language selection and text-only localization. */
(function () {
  "use strict";
  const META=[["en","EN","English","en-US"],["tr","TR","Türkçe","tr-TR"],["es","ES","Español","es-ES"],["de","DE","Deutsch","de-DE"],["fr","FR","Français","fr-FR"],["ja","JA","日本語","ja-JP"],["pt","PT","Português (Brasil)","pt-BR"],["ru","RU","Русский","ru-RU"],["it","IT","Italiano","it-IT"],["zh-CN","简中","简体中文","zh-CN"]], EDITOR={"BROTR · YAYIN MASASI":"BROTR · PUBLISHING DESK","Duyuru hazırla":"Draft an announcement","Yayın Masası | BROTR":"Publishing Desk | BROTR","Burada taslağı hazırla ve önizle. Siteye yazma ve yayımlama işlemi yalnızca yetkili GitHub hesabıyla yapılır. Bu sayfa şifre veya erişim anahtarı istemez.":"Draft and preview your announcement here. Only an authorized GitHub account can change or publish the site. This page never asks for a password or access token.","Duyuruyu desteklenen tüm dillerde yaz ve":"Write the announcement in all supported languages, then click","Yayın metnini hazırla":"Prepare the announcement","düğmesine bas.":".","Hazırlanan dosyayı kopyala ve":"Copy the prepared file and choose","GitHub’da duyuru dosyasını aç":"Open announcement file on GitHub","bağlantısını kullan.":".","GitHub’da":"On GitHub, sign in as","hesabınla mevcut dosyanın tamamını kopyaladığın içerikle değiştir.":"and replace the entire file with the copied contents. Select","ile kaydedince GitHub Pages siteyi günceller.":"to save and update the website.","1 · Duyuru":"1 · Announcement","Ne yapmak istiyorsun?":"What would you like to do?","Yeni duyuru":"New announcement","Gösterilecek yayın tarihi ve saati (Türkiye)":"Displayed date and time (Türkiye)","Bağlantı (isteğe bağlı, HTTPS)":"Link (optional, HTTPS)","Bu tarih sıralama içindir; zamanlanmış yayın değildir. GitHub’da kaydettiğinde yayıma girer.":"This date controls display order, not scheduled publishing. Your post goes live after you save it on GitHub.","Başlık":"Title","Kısa özet":"Short summary","Tam duyuru":"Full announcement","2 · Önizle ve yayımla":"2 · Preview and publish","Yayın önizlemesi":"Publication preview","GitHub’a yapıştırılacak dosyanın tamamı":"Full file contents to paste on GitHub","Dosya içeriğini kopyala":"Copy file contents","GitHub’da duyuru dosyasını aç ↗":"Open announcement file on GitHub ↗","Sitenin diğer bölümlerini düzenle":"Edit the rest of the website","Metinler, görünüm ve bölüm düzeni için kendi GitHub hesabınla ana site dosyasını açabilirsin.":"Use your own GitHub account to edit the site's text, appearance, and section layout.","Ana site dosyasını GitHub’da düzenle ↗":"Edit the main site file on GitHub ↗","Canlı duyuruları aç":"Open live announcements","Güncel duyuru dosyası okunuyor…":"Reading the current announcement file…","Taslak hazır. Henüz yayımlanmadı.":"Draft ready. It has not been published.","Bu duyuru siz düzenlerken değişmiş. Taslağını kopyala, sayfayı yenile ve güncel sürümden devam et.":"This announcement changed while you were editing it. Copy your draft, refresh, and continue from the latest version.","Bağlantı, kullanıcı adı veya parola içermeyen geçerli bir HTTPS adresi olmalı.":"Enter a valid HTTPS link without a username or password.","Geçerli bir tarih ve saat gir.":"Enter a valid date and time.","İki dilde de başlık, özet ve tam metin gerekli.":"A title, summary, and full announcement are required in every language.","Başlık, özet veya tam metin belirtilen sınırın dışında.":"The title, summary, or full announcement exceeds its length limit.","Güncel duyuru dosyası okunamadı. Eski duyuruları korumak için yeni dosya hazırlanmadı.":"The current announcement file could not be read. No new file was generated, so past announcements are safe.","Dosya hazırlanamadı. Mevcut duyurular değiştirilmedi.":"The file could not be generated. Existing announcements were not changed.","Kopyalandı. Şimdi GitHub’daki duyuru dosyasına yapıştır.":"Copied. Paste the contents into the announcement file on GitHub.","Metin seçildi. Ctrl+C ile kopyalayabilirsin.":"Text selected. Press Ctrl+C to copy it.","Duyuru listesi şu an okunamadı. Hazırlamayı tekrar deneyebilirsin.":"The announcement list could not be read. You can try preparing the file again."}, TR={"BROTR · PUBLISHING DESK":"BROTR · YAYIN MASASI","Draft an announcement":"Duyuru hazırla","Publishing Desk | BROTR":"Yayın Masası | BROTR","Draft and preview your announcement here. Only an authorized GitHub account can change or publish the site. This page never asks for a password or access token.":"Burada taslağı hazırla ve önizle. Siteye yazma ve yayımlama işlemi yalnızca yetkili GitHub hesabıyla yapılır. Bu sayfa şifre veya erişim anahtarı istemez.","Write the announcement in all supported languages, then click":"Duyuruyu desteklenen tüm dillerde yaz ve","Prepare the announcement":"Yayın metnini hazırla","Copy the prepared file and choose":"Hazırlanan dosyayı kopyala ve","Open announcement file on GitHub":"GitHub’da duyuru dosyasını aç","On GitHub, sign in as":"GitHub’da","and replace the entire file with the copied contents. Select":"hesabınla mevcut dosyanın tamamını kopyaladığın içerikle değiştir.","to save and update the website.":"ile kaydedince GitHub Pages siteyi günceller.","1 · Announcement":"1 · Duyuru","What would you like to do?":"Ne yapmak istiyorsun?","New announcement":"Yeni duyuru","Displayed date and time (Türkiye)":"Gösterilecek yayın tarihi ve saati (Türkiye)","Link (optional, HTTPS)":"Bağlantı (isteğe bağlı, HTTPS)","This date controls display order, not scheduled publishing. Your post goes live after you save it on GitHub.":"Bu tarih sıralama içindir; zamanlanmış yayın değildir. GitHub’da kaydettiğinde yayıma girer.","Title":"Başlık","Short summary":"Kısa özet","Full announcement":"Tam duyuru","2 · Preview and publish":"2 · Önizle ve yayımla","Publication preview":"Yayın önizlemesi","Full file contents to paste on GitHub":"GitHub’a yapıştırılacak dosyanın tamamı","Copy file contents":"Dosya içeriğini kopyala","Open announcement file on GitHub ↗":"GitHub’da duyuru dosyasını aç ↗","Edit the rest of the website":"Sitenin diğer bölümlerini düzenle","Use your own GitHub account to edit the site's text, appearance, and section layout.":"Metinler, görünüm ve bölüm düzeni için kendi GitHub hesabınla ana site dosyasını açabilirsin.","Edit the main site file on GitHub ↗":"Ana site dosyasını GitHub’da düzenle ↗","Open live announcements":"Canlı duyuruları aç","Reading the current announcement file…":"Güncel duyuru dosyası okunuyor…","Draft ready. It has not been published.":"Taslak hazır. Henüz yayımlanmadı.","This announcement changed while you were editing it. Copy your draft, refresh, and continue from the latest version.":"Bu duyuru siz düzenlerken değişmiş. Taslağını kopyala, sayfayı yenile ve güncel sürümden devam et.","Enter a valid HTTPS link without a username or password.":"Bağlantı, kullanıcı adı veya parola içermeyen geçerli bir HTTPS adresi olmalı.","Enter a valid date and time.":"Geçerli bir tarih ve saat gir.","A title, summary, and full announcement are required in every language.":"Her dilde başlık, özet ve tam duyuru gerekli.","The title, summary, or full announcement exceeds its length limit.":"Başlık, özet veya tam metin belirtilen sınırın dışında.","The current announcement file could not be read. No new file was generated, so past announcements are safe.":"Güncel duyuru dosyası okunamadı. Eski duyuruları korumak için yeni dosya hazırlanmadı.","The file could not be generated. Existing announcements were not changed.":"Dosya hazırlanamadı. Mevcut duyurular değiştirilmedi.","Copied. Paste the contents into the announcement file on GitHub.":"Kopyalandı. Şimdi GitHub’daki duyuru dosyasına yapıştır.","Text selected. Press Ctrl+C to copy it.":"Metin seçildi. Ctrl+C ile kopyalayabilirsin.","The announcement list could not be read. You can try preparing the file again.":"Duyuru listesi şu an okunamadı. Hazırlamayı tekrar deneyebilirsin.","Navigation":"Ana menü","Choose language":"Dil seç","Language options":"Dil seçenekleri","Choose language: {name}":"Dil seç: {name}","Menu":"Menü","Main navigation":"Ana menü","Project filter":"Proje filtresi","Search projects…":"Projelerde ara…","Copy command":"Komutu kopyala","Command copied.":"Komut kopyalandı.","Command selected; press Ctrl+C to copy.":"Komut seçildi; Ctrl+C ile kopyalayabilirsin.","Back to top":"Yukarı çık","Reduce motion":"Hareket efektlerini azalt","Enable motion effects":"Hareket efektlerini aç","Reduce motion effects":"Hareket efektlerini azalt","Motion reduced by system preference":"Hareket efektleri cihaz ayarına göre azaltıldı","{count} project":"{count} proje","{count} projects":"{count} proje","Latest announcement":"En yeni duyuru","BROTR NEWS":"BROTR DUYURUSU","Read the full announcement":"Duyurunun tamamını oku","Open link":"Bağlantıyı aç","BROTR — Official Project Hub":"BROTR — Resmî Proje Merkezi","BROTR — official home of Minecraft mods, games, applications, websites, community resources and official profiles.":"BROTR — Minecraft modları, oyunlar, uygulamalar, internet siteleri, topluluk kaynakları ve resmî hesaplar."};
  const base=new URL(".",document.currentScript.src), root=document.documentElement;
  const codeSet=new Set(META.map(x=>x[0]));
  const byCode=code=>META.find(x=>x[0]===code)||META[0];
  let code="en",dict=Object.create(null),counter=0,hasCollected=false,editor=false,records=[],attributes=[];
  const inflight=new Map();
  const tidy=value=>String(value||"").trim().replace(/\s+/gu," ");
  function resolve(value) {
    if(typeof value!=="string")return "";
    const lang=value.trim().toLowerCase().replace(/_/g,"-");
    if(lang==="zh"||lang.startsWith("zh-"))return "zh-CN";
    const short=lang.split("-")[0];return codeSet.has(short)?short:"";
  }
  function selectInitial() {
    try { const forced=resolve(new URL(location.href).searchParams.get("lang"));if(forced)return forced; } catch {}
    try { const saved=resolve(localStorage.getItem("brotr-language"));if(saved)return saved; } catch {}
    for(const tag of [...(navigator.languages||[]),navigator.language]){const matched=resolve(tag);if(matched)return matched;}
    return "en";
  }
  function translate(key,tr,vars) {
    const text=code==="tr"?(tr??TR[key]??key):(dict[key]??key);
    return vars ? text.replace(/\{([a-z]+)\}/gi,(mark,name)=>Object.prototype.hasOwnProperty.call(vars,name)?String(vars[name]):mark) : text;
  }
  function dictionary(lang) {
    if(lang==="en"||lang==="tr")return Promise.resolve(Object.create(null));
    if(!inflight.has(lang)){
      const request=fetch(new URL("locales/"+lang+".json",base),{credentials:"same-origin"}).then(r=>{
        if(!r.ok)throw new Error("LOCALE_LOAD");return r.json();
      }).then(value=>{
        if(!value||Array.isArray(value)||typeof value!=="object")throw new Error("LOCALE_FORMAT");
        return Object.assign(Object.create(null),value);
      }).catch(error=>{inflight.delete(lang);throw error;});
      inflight.set(lang,request);
    }
    return inflight.get(lang);
  }
  function collect() {
    if(hasCollected)return;
    hasCollected=true;
    editor=!!document.getElementById("compose");
    if(!editor)for(const pane of document.body.querySelectorAll('[lang="en"],[lang="tr"]')){
      if(pane.closest("option,[data-brotr-native],[data-locale-autonym]"))continue;
      pane.dataset.brotrPane=pane.getAttribute("lang");
    }
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
    for(let node=walker.nextNode();node;node=walker.nextNode()){
      const parent=node.parentElement;
      if(!parent||parent.closest("script,style,code,option:not([data-i18n-option]),[data-locale-autonym],[data-brotr-native],#hero-news-title,#hero-news-date,#project-result-count,[data-i18n-key]"))continue;
      const original=node.nodeValue, key=tidy(original);
      if(!key||!/\p{L}/u.test(key))continue;
      if(!editor&&parent.closest("[data-brotr-pane]")?.dataset.brotrPane!=="en")continue;
      if(editor&&!(key in EDITOR)&&!["Title","Short summary","Full announcement"].includes(key))continue;
      records.push({node,key:editor?(EDITOR[key]||key):key,source:original,pre:original.match(/^\s*/u)[0],post:original.match(/\s*$/u)[0]});
    }
    if(!editor)for(const el of document.querySelectorAll("[aria-label],[title],[placeholder]")){
      for(const field of ["aria-label","title","placeholder"]){
        const key=el.getAttribute(field);
        if(key&&/\p{L}/u.test(key))attributes.push({el,field,key});
      }
    }
  }
  function refresh(scope=document){
    scope.querySelectorAll("[data-brotr-native]").forEach(node=>{
      node.hidden=node.dataset.brotrNative!==code;
    });
    scope.querySelectorAll("[data-i18n-key]").forEach(node=>{
      node.textContent=translate(node.dataset.i18nKey,node.dataset.i18nTr);
    });
  }
  function apply(lang,values) {
    collect();
    code=lang;dict=values;
    const view=lang==="tr"?"tr":"en";
    root.dataset.brotrBase=view;root.lang=lang;
    if(!editor){
      for(const el of document.querySelectorAll("[data-brotr-pane]")){
        if(el.dataset.brotrPane==="en")el.setAttribute("lang",lang==="tr"?"en":lang);
      }
    }
    for(const value of records){
      if(!value.node.isConnected)continue;
      value.node.nodeValue=lang==="en"&&!editor?value.source:
        lang==="tr"&&!editor?value.source:value.pre+translate(value.key,editor&&value.key in TR?TR[value.key]:undefined)+value.post;
    }
    for(const a of attributes)a.el.setAttribute(a.field,translate(a.key));
    if(editor)document.title=translate("Publishing Desk | BROTR");
    refresh();
  }
  async function use(requested,remember=false){
    const ticket=++counter;let lang=resolve(requested)||"en",d;
    try{d=await dictionary(lang);}catch{lang="en";d=await dictionary("en");}
    if(ticket!==counter)return null;
    apply(lang,d);
    if(remember){
      try {localStorage.setItem("brotr-language",lang);}catch{}
      try {const url=new URL(location.href);url.searchParams.set("lang",lang);history.replaceState(history.state,"",url);}catch{}
    }
    return lang;
  }
  function languageNodes(wrapper){
    for(const [k,badge,name] of META){
      const option=document.createElement("option");option.value=k;option.textContent=name;option.lang=k;wrapper.append(option);
    }
  }
  window.BROTRI18N=Object.freeze({
    meta:META, resolve, selectInitial,use,t:translate, refresh, options:languageNodes,
    get current(){return code;}, name:lang=>byCode(lang)[2], badge:lang=>byCode(lang)[1], locale:lang=>byCode(lang)[3]
  });
})();
