// Run with Playwright Core installed: CHROME_PATH=/path/to/chrome node tests/site-device-matrix.mjs
// Serve docs locally on 127.0.0.1:8765; set BASE to use a different served URL.
import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const base=process.env.BASE||"http://127.0.0.1:8765/";
const exe=process.env.CHROME_PATH||undefined;
const browser=await chromium.launch({executablePath:exe,headless:true,args:["--no-sandbox"]});
const cases=[
 ["compact phone",320,568,true,"tr"],["small Android",360,640,true,"ru"],["common phone",390,844,true,"en"],
 ["large phone",430,932,true,"zh-CN"],["compact landscape",568,320,true,"de"],["wide landscape phone",844,390,true,"es"],
 ["foldable",600,900,true,"ja"],["breakpoint before",650,800,true,"fr"],["breakpoint after",651,800,true,"it"],
 ["small tablet",768,1024,true,"pt"],["tablet portrait",820,1180,true,"ru"],["tablet landscape",1024,768,true,"de"],
 ["small laptop",1280,720,false,"en"],["desktop",1440,900,false,"fr"],["full HD",1920,1080,false,"tr"],
 ["ultrawide",2560,1080,false,"en"],["4K",3840,2160,false,"zh-CN"]
];
let serious=0,touchIssues=0;const rec=[];
const fit=(r,w,h)=>r&&r.x>=-.5&&r.y>=-.5&&r.x+r.width<=w+1&&r.y+r.height<=h+1;
try {
for(const [name,w,h,touch,lang] of cases){
 const context=await browser.newContext({viewport:{width:w,height:h},hasTouch:touch,isMobile:touch,deviceScaleFactor:touch?2:1,reducedMotion:"reduce",locale:lang});
 const page=await context.newPage();page.setDefaultTimeout(6500);
 const failures=[],small=[],js=[];page.on("pageerror",e=>js.push(e.message));
 const verify=async(label,fn)=>{try{await fn();}catch(e){failures.push(label+": "+String(e.message).split("\n")[0]);}};
 const noOverflow=async()=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"document overflow");
 const touchHeight=async(sel,key)=>{
  if(!touch)return;
  const loc=page.locator(sel);if(!(await loc.isVisible()))return;const b=await loc.boundingBox();
  if(b.width<43.5||b.height<43.5)small.push(key+"="+Math.round(b.width)+"x"+Math.round(b.height));
 };
 const openLang=async()=>{
  const control=page.locator("#language-trigger"); await control.press("Enter");
  const panel=page.locator("#language-panel"); await panel.waitFor({state:"visible"});
  assert(fit(await panel.boundingBox(),w,h),"language panel outside viewport");
  assert.equal(await panel.locator("[data-site-language]").count(),10);
  await page.keyboard.press("Escape");
 };
 await verify("boot",async()=>{await page.goto(base+"?lang="+lang);await page.locator('html[lang="'+lang+'"]').waitFor({state:"attached"});await page.locator("#appearance-toggle").waitFor({state:"visible"});await noOverflow();});
 await verify("header",async()=>{
  const box=await page.locator(".site-header .nav").boundingBox();assert(fit(box,w,h),"header outside");
  for(const [sel,key] of [["#language-trigger","language"],["#motion-toggle","motion"],["#appearance-toggle","appearance"],["#menu","menu"]])await touchHeight(sel,key);
  const r=await page.evaluate(()=>[...document.querySelectorAll(".nav-tools > :is(button,div)")].filter(x=>x.getClientRects().length&&!x.hidden).map(x=>{const b=x.getBoundingClientRect();return [b.x,b.y,b.right,b.bottom];}));
  if(touch)for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++)assert(r[i][2]<=r[j][0]+1||r[j][2]<=r[i][0]+1||r[i][3]<=r[j][1]+1||r[j][3]<=r[i][1]+1,"top controls overlap");
 });
 await verify("language",openLang);
 await verify("appearance",async()=>{
  await page.locator("#appearance-toggle").press("Enter");
  const modal=page.locator("#appearance-dialog[open]");
  await modal.waitFor({state:"visible"});assert(fit(await modal.boundingBox(),w,h),"dialog outside viewport");
  assert(fit(await page.locator("#appearance-close-btn").boundingBox(),w,h),"dialog close outside viewport");
  assert(fit(await page.locator("#appearance-reset").boundingBox(),w,h),"reset outside viewport");
  assert(fit(await page.locator("#appearance-close").boundingBox(),w,h),"done outside viewport");
  await touchHeight("#appearance-close","dialog done");
  await touchHeight("#appearance-reset","dialog reset");
  assert.equal(await modal.locator("select,.appearance-cursor").count(),0);
  const choose=async(group,value)=>{
   const trigger=page.locator("#appearance-"+group);
   await trigger.press("Enter");
   const row=page.locator("#appearance-"+group+"-choices [data-value='"+value+"']");
   await row.waitFor({state:"visible"});
   if(touch) assert((await row.boundingBox()).height>=43,"picker option touch target");
   await row.press("Enter");
   await page.waitForFunction(group=>!document.getElementById("appearance-"+group).closest("details").open,group);
  };
  await choose("theme","ocean");
  await choose("motion","calm");
  await page.locator("#appearance-advanced > summary").press("Enter");
  await choose("surface","contrast");
  await choose("density","roomy");
  await choose("size","largest");
  await page.locator("#appearance-close").press("Enter");await noOverflow();
  assert.equal(await page.locator("html").getAttribute("data-visual-theme"),"personal-ocean");
  await page.reload();await page.locator("#appearance-toggle").waitFor({state:"visible"});await noOverflow();
  assert.equal(await page.locator("html").getAttribute("data-personal-cursor"),null);
  assert.equal(await page.locator("html").getAttribute("data-personal-motion"),"calm");
  await page.locator("#appearance-toggle").press("Enter");await page.locator("#appearance-reset").press("Enter");
  await page.keyboard.press("Escape");await modal.waitFor({state:"hidden"});await page.waitForFunction(()=>document.getElementById("appearance-toggle").getAttribute("aria-expanded")==="false");assert.equal(await page.locator("html").getAttribute("data-personal-size"),"normal");
 });
 await verify("navigation",async()=>{
  const menu=page.locator("#menu");if(await menu.isVisible()){
   await menu.press("Enter");const panel=page.locator("#navigation");assert(await panel.isVisible());assert(fit(await panel.boundingBox(),w,h),"navigation overflow");
   await panel.locator('a[href="#announcements"]').press("Enter");assert.equal(await menu.getAttribute("aria-expanded"),"false");
  }
  await page.locator("#absolute-titles .announcement-details > summary").press("Enter");
  await page.locator("#absolute-titles details[open]").waitFor({state:"attached"});await noOverflow();
  await page.locator("#announcement-archive > summary").press("Enter");await page.locator("#announcement-empty").waitFor({state:"visible"});
 });
 await verify("projects",async()=>{
  await page.locator("#search").fill("NO_MATCH_23589");await page.locator("#no-results").waitFor({state:"visible"});
  await page.locator("#project-reset").press("Enter");await page.locator("#mahoraga").waitFor({state:"visible"});await page.locator("#levelist").waitFor({state:"visible"});
  await page.locator('[data-theme-select="mahoraga"]').press("Enter");
  await page.locator('html[data-identity="mahoraga"]').waitFor({state:"attached"});await noOverflow();
 });
 if(touch||w===1440)await verify("publishing desk",async()=>{
  await page.goto(base+"yayin.html?lang="+lang);
  await page.locator("#desk-fields fieldset").first().waitFor({state:"visible"});
  assert.equal(await page.locator("#desk-fields fieldset").count(),10);
  await noOverflow();
  assert(await page.locator("#generate").isVisible());
 });
 if(js.length)failures.push("page errors: "+js.join(" | "));
 serious+=failures.length;touchIssues+=small.length;
 rec.push({name,w,h,lang,failures,small});
 console.log(JSON.stringify(rec.at(-1)));
 await context.close();
}
} finally {await browser.close();}
console.log(JSON.stringify({summary:{profiles:rec.length,serious,touchIssues}}));
if(serious||touchIssues)process.exitCode=1;
