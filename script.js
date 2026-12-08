/* 表示内容は data.js（管理画面が書き出す）の window.SITE から組み立てます */
const S = window.SITE || {};
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---- 日本語を文節の切れ目だけで折り返すための <wbr> 挿入 ---- */
const seg = window.Intl && Intl.Segmenter ? new Intl.Segmenter("ja", { granularity: "word" }) : null;
const isContent = w => /^[一-鿿々〇ァ-ヺーA-Za-z0-9０-９Ａ-Ｚａ-ｚ¥]/.test(w);
const isOpen = w => /^[「『（(［\[【〈《“‘]/.test(w);
const isClose = w => /[、。！？!?」』）)］\]】〉》”’・／\/：:]$/.test(w);
function phrase(line) {
  if (!seg) return esc(line);
  const ws = [...seg.segment(line)].map(x => x.segment);
  let out = "", prev = "p";
  ws.forEach((w, i) => {
    let kind = isContent(w) ? "c" : /^\s+$/.test(w) ? "s" : isOpen(w) ? "o" : isClose(w) ? "x" : "h";
    // 「お送り」「ご相談」など、お／ご ＋ 自立語は文節の頭として扱う
    if (kind === "h" && /^[おご]$/.test(w) && ws[i + 1] && isContent(ws[i + 1])) kind = "c";
    if (i > 0 && prev !== "o" && prev !== "s" && ((kind === "c" && prev !== "c") || kind === "o" || (prev === "x" && kind !== "x"))) out += "<wbr>";
    out += esc(w);
    prev = kind;
  });
  return out;
}
/* 文章 → HTML（改行は <br>、*強調* は <b>） */
function ph(text, br = "<br>") {
  return String(text || "").split("\n").map(line =>
    line.split("*").map((part, i) => i % 2 ? `<b${/^[\d,.]+$/.test(part) ? ' class="num"' : ""}>${esc(part)}</b>` : phrase(part)).join("")
  ).join(br);
}
const plain = (text, br = "<br>") => esc(text).replace(/\n/g, br);
const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
const lineIco = '<svg class="ico"><use href="#i-line"/></svg>';
const pub = list => (Array.isArray(list) ? list : []).filter(x => x && x.pub !== false);
const no = i => String(i + 1).padStart(2, "0");

/* ---- 共通 ---- */
document.querySelectorAll(".js-line").forEach(a => { a.href = S.line || "#"; });
const IG = S.instagram || "";
const igId = (IG.match(/instagram\.com\/([^/?#]+)/) || [])[1];
document.querySelectorAll(".js-insta").forEach(a => { if (IG) a.href = IG; else a.hidden = true; });
document.querySelectorAll(".js-insta-id").forEach(e => { e.textContent = igId ? "@" + igId : ""; });
const IGT = S.insta || {};
set("#instaLabel", esc(IGT.label));
set("#instaText", ph(IGT.text));
if ($("#instaText")) $("#instaText").hidden = !IGT.text;
document.querySelectorAll(".js-insta-btn").forEach(e => { e.textContent = IGT.button || "Instagramを見る"; });
if (!IG) { document.body.classList.add("no-insta"); if ($("#insta")) $("#insta").hidden = true; }

/* ---- ヒーロー ---- */
const H = S.hero || {};
if ($("#heroImg")) $("#heroImg").src = H.image || "";
set("#heroKicker", esc(H.kicker));
set("#heroSmall", esc(H.small));
set("#heroBig", esc(H.big));
set("#heroLead", ph(H.lead, '<br class="sp">'));
set("#heroSub", ph(H.sub));
set("#heroBtn", esc(H.button));
const C = S.campaign || {};
set("#facts", (S.facts || []).map(f => `<li><span class="facts__label">${esc(f.label)}</span><span class="facts__val">${ph(f.value)}</span></li>`).join("")
  + (C.value ? `<li class="facts__camp"><span class="facts__label">${esc(C.label)}</span><span class="facts__val">${ph(C.value)}</span></li>` : ""));

/* ---- 制作実績 ---- */
const works = pub(S.works).filter(w => w.img);
set("#galleryCap", ph((S.gallery || {}).caption));
set("#worksIntro", ph(S.worksIntro));
(() => {
  // 一覧ページ（works.html）は全件、トップページは最初の数件だけ
  const ALL = document.body.hasAttribute("data-works-all");
  if (!$("#worksGrid")) return;
  if (!works.length) { if ($("#gallery")) $("#gallery").hidden = true; $("#works").hidden = true; return; }
  // 流れる帯：実績の写真を2周分
  let imgs = works.slice(0, 14).map(w => w.img);
  while (imgs.length < 8) imgs = imgs.concat(imgs);
  set("#strip", [...imgs, ...imgs].map(s => `<img src="${esc(s)}" alt="" loading="lazy">`).join(""));

  const cats = [...new Set(works.map(w => (w.cat || "").trim()).filter(Boolean))];
  let cat = "", shown = [];
  const limit = () => innerWidth < 640 ? 6 : innerWidth < 1100 ? 9 : 8;
  const grid = $("#worksGrid"), more = $("#worksMore"), filters = $("#worksFilters");
  function draw() {
    const list = cat ? works.filter(w => (w.cat || "").trim() === cat) : works;
    shown = ALL ? list : list.slice(0, limit());
    grid.innerHTML = shown.map((w, i) => `
      <button class="work" data-i="${i}" aria-label="${esc(w.title || "制作実績")}を拡大">
        <img src="${esc(w.img)}" alt="${esc(w.title || "")}" loading="lazy">
        <span class="work__no num">${no(i)}</span>
        ${w.title || w.cat ? `<span class="work__cap">${w.cat ? `<span class="work__cat">${esc(w.cat)}</span>` : ""}${w.title ? `<span class="work__title">${esc(w.title)}</span>` : ""}</span>` : ""}
      </button>`).join("");
    if (more) { more.hidden = list.length <= shown.length; more.textContent = `制作実績をすべて見る（全${list.length}件）`; }
    set("#worksCount", `<b class="num">${list.length}</b>件`);
    if (filters) filters.querySelectorAll("button").forEach(b => b.classList.toggle("is-on", b.dataset.cat === cat));
  }
  if (ALL && cats.length) {
    filters.innerHTML = [["", "すべて"], ...cats.map(c => [c, c])].map(([v, l]) => `<button data-cat="${esc(v)}">${esc(l)}</button>`).join("");
    filters.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { cat = b.dataset.cat; draw(); } });
  }
  if (!ALL) { let lw = innerWidth; addEventListener("resize", () => { if (innerWidth !== lw) { lw = innerWidth; draw(); } }); }
  draw();

  /* 拡大表示 */
  const lb = $("#lb"); let cur = 0;
  const show = i => {
    cur = (i + shown.length) % shown.length;
    const w = shown[cur];
    $("#lbImg").src = w.img; $("#lbImg").alt = w.title || "";
    $("#lbCount").textContent = `${no(cur)} / ${no(shown.length - 1)}`;
    $("#lbCat").textContent = w.cat || ""; $("#lbTitle").textContent = w.title || "";
  };
  const open = i => { show(i); lb.hidden = false; document.body.classList.add("lock"); requestAnimationFrame(() => lb.classList.add("is-open")); };
  const close = () => { lb.classList.remove("is-open"); document.body.classList.remove("lock"); setTimeout(() => { lb.hidden = true; }, 250); };
  grid.addEventListener("click", e => { const b = e.target.closest(".work"); if (b) open(+b.dataset.i); });
  $("#lbClose").addEventListener("click", close);
  $("#lbPrev").addEventListener("click", () => show(cur - 1));
  $("#lbNext").addEventListener("click", () => show(cur + 1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb__fig")) close(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });
  let sx = null;
  lb.addEventListener("touchstart", e => { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => { if (sx == null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); sx = null; });
})();

/* ---- 選ばれる理由 ---- */
set("#reasons", (S.reasons || []).map((r, i) => `
  <article class="reason reveal">
    <figure><img loading="lazy" src="${esc(r.img)}" alt=""></figure>
    <span class="reason__no">${no(i)}</span>
    <h3 data-fit>${esc(r.title)}</h3>
    <p>${ph(r.text)}</p>
  </article>`).join(""));

/* ---- 商品 ---- */
const drinks = pub(S.drinks);
const T = S.lineupTile || {};
set("#lineupNote", ph(S.lineupNote));
set("#drinks", drinks.map((d, i) => `
  <button class="drink" data-i="${i}" aria-label="${esc(d.name)}の詳細">
    ${d.rec ? '<span class="tag">オススメ</span>' : ""}
    <span class="drink__img"><img src="${esc((d.images || [])[0] || "")}" alt="" loading="lazy"></span>
    <span class="drink__name">${esc(d.name)}</span>
    <span class="drink__alc">Alc: ${esc(d.alcohol)}</span>
    <span class="drink__price"><span class="num">${esc(d.price)}</span><small>（税込）</small></span>
    <span class="drink__more" aria-hidden="true">＋</span>
  </button>`).join("") + (T.text ? `
  <a class="drink-cta" style="--c2:${drinks.length % 2 + 1};--c3:${drinks.length % 3 + 1};--c4:${drinks.length % 4 + 1}" href="${esc(S.line || "#")}" target="_blank" rel="noopener">
    <span class="num">${esc(T.number)}</span>
    <span class="drink-cta__t">${ph(T.text)}</span>
    <span class="link-arrow">${lineIco}LINEで相談する</span>
  </a>` : ""));

const W = S.wrapping || {};
set("#extras", `
  <div class="extras__wrap">
    <p class="extras__label">WRAPPING ONLY</p>
    <h3>${esc(W.title)}</h3>
    <p class="price"><span class="num">${esc(W.price)}</span><small>（税込）</small></p>
    <p class="extras__text">${ph(W.text)}</p>
    <a class="link-arrow" href="${esc(S.line || "#")}" target="_blank" rel="noopener">${lineIco}LINEで相談する</a>
  </div>
  <dl class="extras__opt">${(S.options || []).map(o => `<div><dt>${esc(o.name)}</dt><dd><span class="num">${esc(o.price)}</span><small>（税込）</small></dd></div>`).join("")}</dl>`);

const P = S.shipping || {}, rows = P.rows || [];
set("#ship", `
  <div class="ship__head">
    <p class="extras__label">SHIPPING</p>
    <h3 data-fit><span class="gold">${plain(P.title)}</span></h3>
    <p class="ship__cap">${esc(P.caption)}</p>
  </div>
  <table>
    <thead><tr><th>お届け先</th><th>${esc(P.col1)}</th><th>${esc(P.col2)}</th><th>${esc(P.col3)}</th></tr></thead>
    <tbody>${rows.map((r, i) => `<tr><th>${esc(r.area)}</th><td>${esc(r.a)}</td><td>${esc(r.b)}</td>${i ? "" : `<td rowspan="${rows.length}" class="free">${plain(P.free)}</td>`}</tr>`).join("")}</tbody>
  </table>`);

/* ---- 流れ・FAQ・お問い合わせ・法的表示 ---- */
set("#flowList", (S.flow || []).map((f, i) => `
  <li class="reveal"><figure><img loading="lazy" src="${esc(f.img)}" alt=""></figure><span class="flow__no">${no(i)}</span><h3>${esc(f.title)}</h3><p>${ph(f.text)}${f.note ? `<small>${ph(f.note)}</small>` : ""}</p></li>`).join(""));
set("#faqList", (S.faq || []).map((f, i) => `<details class="reveal"${i ? "" : " open"}><summary>${esc(f.q)}</summary><p>${ph(f.a)}</p></details>`).join(""));
const K = S.contact || {};
if ($("#ctaImg")) $("#ctaImg").src = K.image || "";
set("#ctaTitle", esc(K.title)); set("#ctaLead", esc(K.lead)); set("#ctaText", ph(K.text)); set("#ctaBtn", esc(K.button));
set("#legal", (S.legal || []).map(l => `<details><summary>${esc(l.title)}</summary><dl>${(l.rows || []).map(r => `<dt>${esc(r.k)}</dt><dd>${plain(r.v)}</dd>`).join("")}</dl></details>`).join(""));
const F = S.footer || {};
set("#footWarn", esc(F.warn)); set("#footCopy", esc(F.copy));

/* ---- 商品モーダル ---- */
const modal = $("#modal");
function openModal(d) {
  const imgs = d.images || [];
  $("#mName").textContent = d.name;
  $("#mType").textContent = d.type;
  $("#mDesc").textContent = d.desc;
  $("#mAlc").textContent = d.alcohol;
  $("#mPrice").textContent = d.price;
  $("#mBadge").hidden = !d.rec;
  $("#mImg").src = imgs[0] || "";
  $("#mThumbs").innerHTML = imgs.length > 1 ? imgs.map((n, i) => `<img src="${esc(n)}" alt="" class="${i ? "" : "is-on"}">`).join("") : "";
  modal.hidden = false;
  document.body.classList.add("lock");
  requestAnimationFrame(() => modal.classList.add("is-open"));
}
function closeModal() {
  modal.classList.remove("is-open");
  document.body.classList.remove("lock");
  setTimeout(() => { modal.hidden = true; }, 300);
}
if (modal) {
$("#drinks").addEventListener("click", e => { const c = e.target.closest(".drink"); if (c) openModal(drinks[c.dataset.i]); });
$("#mThumbs").addEventListener("click", e => {
  if (e.target.tagName !== "IMG") return;
  $("#mImg").src = e.target.src;
  $("#mThumbs").querySelectorAll("img").forEach(t => t.classList.toggle("is-on", t === e.target));
});
$("#mClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
}

/* ---- 年齢確認 ---- */
const age = $("#age");
let verified = false;
try { verified = localStorage.getItem("ageVerified") === "true"; } catch (_) {}
if (!verified) { age.hidden = false; document.body.classList.add("lock"); }
$("#ageYes").addEventListener("click", () => {
  try { localStorage.setItem("ageVerified", "true"); } catch (_) {}
  age.hidden = true; document.body.classList.remove("lock");
});
$("#ageNo").addEventListener("click", () => { location.href = "https://www.google.com"; });

/* ---- ヘッダー・下部ボタン・スクロール表示 ---- */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 10);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

const dock = $(".dock");
new IntersectionObserver(es => es.forEach(e => dock.classList.toggle("is-hidden", e.isIntersecting)), { threshold: 0.5 }).observe($(".cta__body"));

const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---- 1行に収めたい見出しは、枠からはみ出す分だけ文字を縮める ---- */
function fit() {
  document.querySelectorAll("[data-fit]").forEach(el => {
    el.style.fontSize = "";
    const w = el.clientWidth, c = el.scrollWidth;
    if (w && c > w + 1) el.style.fontSize = Math.floor(parseFloat(getComputedStyle(el).fontSize) * w / c * 100) / 100 + "px";
  });
}
if ($("#heroLead")) $("#heroLead").setAttribute("data-fit", "");
fit();
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(fit, 120); });
