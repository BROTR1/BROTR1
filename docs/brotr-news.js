/* BROTR announcements: shared schema and safe read-only rendering. */
(function (root) {
  "use strict";
  const one = (v, max) => {
    if (typeof v !== "string") throw new Error("TEXT_REQUIRED");
    const text = v.trim();
    if (!text || text.length > max) throw new Error("TEXT_LENGTH");
    return text;
  };
  function secureLink(value) {
    if (value == null || value === "") return "";
    if (typeof value !== "string" || value.length > 600) throw new Error("INVALID_LINK");
    let url;
    try { url = new URL(value.trim()); } catch { throw new Error("INVALID_LINK"); }
    if (url.protocol !== "https:" || url.username || url.password) throw new Error("INVALID_LINK");
    return url.href;
  }
  function post(v) {
    if (!v || typeof v !== "object" || !/^news-[a-z0-9](?:[a-z0-9-]{0,69}[a-z0-9])?$/u.test(v.id || "")) throw new Error("INVALID_ID");
    if (typeof v.date !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/u.test(v.date) || !Number.isFinite(Date.parse(v.date)) || new Date(v.date).toISOString() !== v.date) throw new Error("INVALID_DATE");
    const localized = (lang) => ({title:one(v[lang]?.title,96),summary:one(v[lang]?.summary,240),body:one(v[lang]?.body,6500)});
    return {id:v.id, date:v.date, tr:localized("tr"), en:localized("en"), link:secureLink(v.link)};
  }
  function catalog(v) {
    if (!v || v.version !== 1 || !Array.isArray(v.posts) || v.posts.length > 2000) throw new Error("INVALID_CATALOG");
    const items = v.posts.map(post);
    if (new Set(items.map(x => x.id)).size !== items.length) throw new Error("DUPLICATE_ID");
    return {version:1,posts:items};
  }
  const create = (d, tag, cls, value) => {
    const el = d.createElement(tag);
    if (cls) el.className = cls;
    if (value !== undefined) el.textContent = value;
    return el;
  };
  function localized(d, parent, names) {
    for (const lang of ["en","tr"]) {
      const el = create(d,"span","",names[lang]);
      el.lang = lang;
      parent.append(el);
    }
  }
  function render(d, input) {
    const row = post(input);
    const card = create(d,"article","panel announcement-card");
    card.id = row.id;
    card.dataset.published = row.date;
    const top = create(d,"header","announcement-intro");
    const meta = create(d,"div","announcement-meta");
    const badge = create(d,"span","tag announcement-status");
    localized(d,badge,{en:"BROTR NEWS",tr:"BROTR DUYURUSU"});
    const time = create(d,"time");
    time.dateTime = row.date;
    const fmt = (locale) => new Intl.DateTimeFormat(locale,{dateStyle:"long",timeZone:"Europe/Istanbul"}).format(new Date(row.date));
    localized(d,time,{en:fmt("en-US"),tr:fmt("tr-TR")});
    meta.append(badge,time);
    const heading = create(d,"h3");
    heading.id = row.id + "-heading";
    localized(d,heading,{en:row.en.title,tr:row.tr.title});
    card.setAttribute("aria-labelledby",heading.id);
    const brief = create(d,"p");
    localized(d,brief,{en:row.en.summary,tr:row.tr.summary});
    top.append(meta,heading,brief);
    const disclosure = create(d,"details","announcement-details");
    const summary = create(d,"summary");
    localized(d,summary,{en:"Read the full announcement",tr:"Duyurunun tamamını oku"});
    const chevron = create(d,"span","announcement-chevron","⌄");
    chevron.setAttribute("aria-hidden","true");
    summary.append(chevron);
    disclosure.append(summary);
    for (const lang of ["en","tr"]) {
      const pane = create(d,"div","announcement-content");
      pane.lang = lang;
      for (const block of row[lang].body.split(/\n\s*\n/)) {
        pane.append(create(d,"p","managed-announcement-paragraph",block));
      }
      if (row.link) {
        const link = create(d,"a","link",lang === "tr" ? "Bağlantıyı aç" : "Open link");
        link.href = row.link;
        link.rel = "noopener noreferrer";
        pane.append(link);
      }
      disclosure.append(pane);
    }
    card.append(top,disclosure);
    return card;
  }
  async function read(url) {
    const resp = await fetch(url,{cache:"no-cache",credentials:"same-origin"});
    if (!resp.ok) throw new Error("READ_FAILED");
    return catalog(await resp.json());
  }
  root.BROTRNews = Object.freeze({post,catalog,render,read});
})(globalThis);
