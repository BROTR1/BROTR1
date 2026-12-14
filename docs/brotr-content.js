/* Versioned, text-only BROTR content. Never interprets text as HTML. */
(function(root){
"use strict";
const langs=["en","tr","es","de","fr","ja","pt","ru","it","zh-CN"];
const categories={mods:"Minecraft Modları",games:"Oyunlar",apps:"Uygulamalar",sites:"İnternet Siteleri",social:"Sosyal Medya",community:"Topluluk"};
const sections={projects:"Modlar",games:"Oyunlar",apps:"Uygulamalar",websites:"İnternet Siteleri",social:"Sosyal Medya",community:"Topluluk",updates:"Güncellemeler",faq:"SSS",guides:"Rehberler","language-info":"Dil"};
const swatches={mods:"225,196,145",games:"191,187,229",apps:"169,207,194",sites:"203,181,220",social:"209,175,194",community:"187,205,171"};
const slots={
 "hero-intro":["Ana sayfa · giriş metni",".hero > div:first-child > p"],
 "hero-subtitle":["Ana sayfa · Proje Merkezi alt başlığı","#hero-title em"],
 "catalog-title":["Katalog · başlık","#explore .section-head h2"],
 "catalog-intro":["Katalog · açıklama","#explore .section-head > p"],
 "news-title":["Duyurular · bölüm başlığı","#announcements-heading"],
 "mahoraga-title":["Mahoraga · başlık","#mahoraga .project-body h3"],
 "mahoraga-intro":["Mahoraga · açıklama","#mahoraga .project-body > p:first-of-type"],
 "levelist-title":["Levelist · başlık","#levelist .project-body h3"],
 "levelist-intro":["Levelist · açıklama","#levelist .project-body > p:first-of-type"],
 "footer-intro":["Alt bilgi · açıklama","footer.foot > div:first-child > p"],
 "hero-github":["Ana sayfa · GitHub düğmesi",".hero .actions > a:nth-child(2)","link"],
 "footer-github":["Alt bilgi · GitHub",".foot-links > a:nth-child(4)","link"],
 "footer-curseforge":["Alt bilgi · CurseForge",".foot-links > a:nth-child(5)","link"],
 "footer-links":["Alt bilgi · Resmî bağlantılar",".foot-links > a:nth-child(6)","link"]
};
for(const [id,title] of Object.entries(sections)){
 slots["title-"+id]=[title+" · bölüm başlığı","#"+id+" .section-head h2"];
 slots["intro-"+id]=[title+" · bölüm açıklaması","#"+id+" .section-head > p"];
}
for(const [id,title] of Object.entries(categories)){
 slots["card-title-"+id]=[title+" · kategori kartı başlığı",'#explore [data-hub="'+id+'"] h3'];
 slots["card-intro-"+id]=[title+" · kategori kartı açıklaması",'#explore [data-hub="'+id+'"] p'];
}
function text(value,max){
 if(typeof value!=="string"||!value.trim()||value.trim().length>max)throw Error("TEXT");
 return value.trim();
}
function url(value,optional=false){
 if(optional&&!value)return "";
 if(typeof value!=="string"||value.length>650)throw Error("LINK");
 if(/^#[a-z][a-z0-9-]{0,80}$/u.test(value))return value;
 let u;try{u=new URL(value)}catch{throw Error("LINK")}
 if(u.protocol!=="https:"||u.username||u.password)throw Error("LINK");
 return u.href;
}
function record(v){
 if(!v||!/^studio-[a-z0-9][a-z0-9-]{1,70}$/u.test(v.id||"")||!["copy","category","text","link"].includes(v.kind))throw Error("RECORD");
 const x={id:v.id,kind:v.kind};
 if(v.kind==="copy"){
  if(!Object.hasOwn(slots,v.target))throw Error("TARGET");
  x.target=v.target;
  if(slots[x.target][2]==="link")x.url=url(v.url,true);
 }else{
  if(v.kind!=="category"){
   if(!Object.hasOwn(sections,v.target)&&!/^studio-[a-z0-9][a-z0-9-]{1,70}$/u.test(v.target||""))throw Error("TARGET");
   x.target=v.target;
  }
  x.icon=Object.hasOwn(categories,v.icon)?v.icon:"sites";
  if(v.kind==="link")x.url=url(v.url);
 }
 x.text=Object.fromEntries(langs.map(l=>[l,{title:text(v.text?.[l]?.title,x.kind==="copy"?1600:96),...(x.kind==="copy"?{}:{body:text(v.text?.[l]?.body,x.kind==="category"?280:3500)})}]));
 return x;
}
function catalog(v){
 if(!v||v.version!==1||!Array.isArray(v.records)||v.records.length>240)throw Error("CATALOG");
 const records=v.records.map(record),keys=new Set(),slotsSeen=new Set();
 for(const r of records){if(keys.has(r.id)||r.kind==="copy"&&slotsSeen.has(r.target))throw Error("DUPLICATE");keys.add(r.id);if(r.kind==="copy")slotsSeen.add(r.target);}
 const custom=new Set(records.filter(r=>r.kind==="category").map(r=>r.id));
 for(const r of records)if(r.target?.startsWith("studio-")&&!custom.has(r.target))throw Error("TARGET");
 return {version:1,records};
}
root.BROTRContent=Object.freeze({langs,categories,sections,slots,record,catalog});
if(!document.currentScript?.hasAttribute("data-brotr-public"))return;
const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt)n.textContent=txt;return n;};
const current=()=>langs.includes(document.documentElement.lang)?document.documentElement.lang:"en";
const captions={en:"Explore",tr:"Keşfet",es:"Explorar",de:"Entdecken",fr:"Explorer",ja:"見る",pt:"Explorar",ru:"Смотреть",it:"Esplora","zh-CN":"探索"};
const grid=document.querySelector("#explore .hub-grid"),main=document.querySelector("main");
if(!grid||!main)return;
const icon=(id,watermark=false)=>document.querySelector('#explore [data-hub="'+id+'"] '+(watermark?".hub-watermark":".hub-icon"))?.cloneNode(true);
let state=null, watched=[];
const observing=typeof IntersectionObserver==="function"?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){e.target.classList.add("studio-content-in");observing.unobserve(e.target);}
},{threshold:.12}):null;
function watch(node){node.classList.add("studio-authored");watched.push(node);if(observing)observing.observe(node);else node.classList.add("studio-content-in");}
function copy(r,l){
 const [label,selector,kind]=slots[r.target];
 for(const node of document.querySelectorAll(selector)){
  if(kind==="link"){
   if(r.url)node.setAttribute("href",r.url);
   const original=[...node.children].filter(n=>n.matches("span[lang],span[data-brotr-pane]"));
   if(original.length){for(const n of original)n.hidden=true;}
   else if(!node.querySelector(".studio-copy"))for(const n of [...node.childNodes])if(n.nodeType===Node.TEXT_NODE)n.remove();
   let label=node.querySelector(".studio-copy");if(!label){label=el("span","studio-copy");node.prepend(label);}
   label.textContent=r.text[l].title;
  }else{
   const panes=[...node.children].filter(n=>n.matches("[lang],[data-brotr-pane]"));
   if(panes.length){for(const n of panes)n.textContent=r.text[l].title;}
   else node.textContent=r.text[l].title;
  }
 }
}
function makeCategory(r,l,index){
 const words=r.text[l], card=el("a","hub-card studio-added"), art=el("div","hub-art"),top=el("div","hub-top"),bottom=el("div","hub-bottom",captions[l]+"  ↗");
 card.href="#"+r.id;card.style.setProperty("--card-tone",swatches[r.icon]);art.setAttribute("aria-hidden","true");
 const mark=icon(r.icon,true),small=icon(r.icon);
 if(mark)art.append(mark);if(small)top.append(small);
 top.append(el("span","hub-number",String(index).padStart(2,"0")));
 card.append(art,top,el("h3",null,words.title),el("p",null,words.body),bottom);grid.append(card);watch(card);
 const section=el("section","section studio-added"),head=el("div","section-head"),container=el("div");
 section.id=r.id;section.style.setProperty("--studio-extra-rgb",swatches[r.icon]);container.append(el("span","index",String(index).padStart(2,"0")+" /"),el("h2",null,words.title));
 head.append(container,el("p",null,words.body));section.append(head);
 main.insertBefore(section,document.getElementById("language-info")||null);watch(section);
}
function makeBlock(r,l){
 const where=document.getElementById(r.target);if(!where||!main.contains(where))return;
 let place=where.querySelector(":scope > .studio-editorial-grid");if(!place){place=el("div","studio-added studio-editorial-grid");where.append(place);}
 const words=r.text[l], node=el(r.kind==="link"?"a":"article",r.kind==="link"?"directory-card":"resource");
 if(r.kind==="link"){node.href=r.url;if(!r.url.startsWith("#"))node.rel="noopener noreferrer";}
 const badge=icon(r.icon),body=el("div");if(badge)node.append(badge);
 body.append(el("h3",null,words.title),el("p","studio-editorial-body",words.body));node.append(body);
 node.id=r.id;place.append(node);watch(node);
}
function render(){
 if(!state||!state.records.length)return;
 const l=current();
 for(const n of watched)observing?.unobserve(n);watched=[];
 for(const n of document.querySelectorAll(".studio-added"))n.remove();
 for(const r of state.records)if(r.kind==="copy")copy(r,l);
 let index=grid.children.length;
 for(const r of state.records)if(r.kind==="category")makeCategory(r,l,++index);
 for(const r of state.records)if(r.kind==="text"||r.kind==="link")makeBlock(r,l);
}
document.addEventListener("brotr:locale",render);
fetch(new URL("brotr-site-content.json",document.currentScript.src),{credentials:"same-origin",cache:"no-cache"}).then(r=>{if(!r.ok)throw Error("READ");return r.json();}).then(data=>{state=catalog(data);render();}).catch(()=>{});
})(window);
