const U = "https://fukuokashare.com/rasuta/wp-content/uploads/";

const gallery = ["BBYR2099","ENFV2260","ORPQ4986","MSLY8331","EESR6939","THMW7660","LDIT1765","XRTU8604","QJUW8092","FNOO2162","MIJL8640","PJCT8298","VOMR0875"]
  .map(n => `${U}2026/04/${n}.jpeg`);

const img = n => `${U}2026/03/${n}.jpg`;
const drinks = [
  { name:"リステル", images:["SLRL9790","XAPN6117","EIUJ9955","PFFU3614","YDFS7652","XMTT3972"], type:"マスカット／ピーチ／フランボアーズ／青りんご／パイナップル＆パッション／ライチ&ピンクグレープフルーツ（おすすめ）", desc:"甘口で飲みやすい、香り強めのフルーツ系スパークリング", price:"¥3,400", alcohol:"2.5％～", rec:true },
  { name:"バーロワイヤル", images:["SCGE0669","DGJW5071","AJQG3206","MBLW1660","DAEE8612","XSES3028"], type:"グリーンアップル／ストロベリー／ピーチ／マンゴー／ライチ／レモン（おすすめ）", desc:"果実感のある香りと爽やかな余韻が楽しめるフルーツ系スパークリング", price:"¥2,800", alcohol:"3.9%", rec:true },
  { name:"シャメイ<br>スパークリング", images:["LTQB0955","TDKR7360","JTOS5541"], type:"レッドグレープ（オススメ）／アップル／ホワイトグレープジュース", desc:"ジュース感覚で飲みやすい、香り重視のデザート系ノンアルスパークリング", price:"¥2,650", alcohol:"ノンアルコール", rec:true },
  { name:"ポパンドール<br>ベリーウィズベリー", images:["NEHF6322"], type:"ベリーウィズベリー", desc:"ベリーの風味が際立つ個性的一本。しっかりとした果実感を楽しめます。", price:"¥2,600", alcohol:"6.5%", rec:false },
  { name:"ハイパー・エドシック<br>ブリュット", images:["NHFF7696"], type:"ブリュット", desc:"キレのある辛口で、洗礼された大人の味わい。シャンパンらしい本格的な一本。", price:"¥6,000", alcohol:"12%", rec:true },
  { name:"パティオ<br>フィリッツァンテ", images:["PLQO1006","CLMT2814"], type:"ペリカ／アランチャロッサ", desc:"甘く華やか、飲みやすいフルーツ微発泡", price:"¥2,800", alcohol:"4%", rec:false },
  { name:"モアンドール アイス", images:["YCGW6694"], type:"アイス", desc:"爽やかでスッキリとした後味が魅力。エクストラドライよりも軽やかで、飲みやすさを重視した仕上がりです。", price:"¥2,750", alcohol:"8.5%", rec:true },
  { name:"モアンドール<br>エクストラ ドライ", images:["RMVB5171"], type:"エクストラ ドライ", desc:"ほどよいキレとほのかなビター感が特徴の、バランスの取れた一本。スタンダードな味わいで、基準となるシャンパンです。", price:"¥2,750", alcohol:"8.5%", rec:false },
  { name:"モアンドール ロゼ", images:["YCVT7076"], type:"ロゼ", desc:"華やかなロゼの香りとともに、しっかりとした味わいを楽しめる一本。個性的な余韻が印象的です。", price:"¥2,750", alcohol:"8.5%", rec:false },
  { name:"アンジュエール ロゼ", images:["QCSN9758"], type:"ロゼ", desc:"やわらかな甘みとロゼ特有の華やかさが調和した、優雅な味わい。", price:"¥2,600", alcohol:"8.5%", rec:false },
  { name:"アンジュエール<br>ノワール", images:["IORA0623"], type:"ノワール", desc:"王道のシャンパンらしいキレとコクを兼ね備えた一本。しっかりとした味わいを求める方におすすめです。", price:"¥2,600", alcohol:"8.5%", rec:true },
  { name:"デリカ スパークリング ロゼ", images:["EVDY5519"], type:"ロゼ", desc:"ややコクのある味わいで、しっかりとした飲みごたえを感じられる一本です。", price:"¥2,900", alcohol:"8.5%", rec:false },
  { name:"デリカ スパークリング 白", images:["XUZM9568"], type:"白", desc:"軽すぎず、しっかりとしたシャンパンの味わいを楽しめるバランスの良い仕上がり。", price:"¥2,900", alcohol:"8.5%", rec:false },
];

const $ = s => document.querySelector(s);

/* ギャラリー（2周分並べて無限スクロール） */
$("#galleryA").innerHTML = [...gallery, ...gallery].map(s => `<img src="${s}" alt="" loading="lazy">`).join("");

/* 商品カード */
$("#drinks").innerHTML = drinks.map((d, i) => `
  <button class="drink" data-i="${i}" aria-label="${d.name.replace(/<br>/g, " ")}の詳細">
    ${d.rec ? '<span class="tag">オススメ</span>' : ""}
    <span class="drink__img"><img src="${img(d.images[0])}" alt="" loading="lazy"></span>
    <span class="drink__name">${d.name.replace(/<br>/g, " ")}</span>
    <span class="drink__alc">Alc: ${d.alcohol}</span>
    <span class="drink__price"><span class="num">${d.price}</span><small>（税込）</small></span>
    <span class="drink__more" aria-hidden="true">＋</span>
  </button>`).join("") + `
  <a class="drink-cta" href="https://line.me/R/ti/p/@293jfgjp" target="_blank" rel="noopener">
    <span class="num">26</span>
    <span class="drink-cta__t">フレーバー違いを<wbr>含め<wbr>全26種。<br>迷ったら<wbr>LINEで<wbr>ご相談ください。</span>
    <span class="link-arrow"><svg class="ico"><use href="#i-line"/></svg>LINEで相談する</span>
  </a>`;

/* モーダル */
const modal = $("#modal");
function openModal(d) {
  $("#mName").textContent = d.name.replace(/<br>/g, " ");
  $("#mType").textContent = d.type;
  $("#mDesc").textContent = d.desc;
  $("#mAlc").textContent = d.alcohol;
  $("#mPrice").textContent = d.price;
  $("#mBadge").hidden = !d.rec;
  $("#mImg").src = img(d.images[0]);
  const thumbs = $("#mThumbs");
  thumbs.innerHTML = d.images.length > 1
    ? d.images.map((n, i) => `<img src="${img(n)}" alt="" class="${i ? "" : "is-on"}">`).join("") : "";
  modal.hidden = false;
  document.body.classList.add("lock");
  requestAnimationFrame(() => modal.classList.add("is-open"));
}
function closeModal() {
  modal.classList.remove("is-open");
  document.body.classList.remove("lock");
  setTimeout(() => { modal.hidden = true; }, 300);
}
$("#drinks").addEventListener("click", e => {
  const c = e.target.closest(".drink");
  if (c) openModal(drinks[c.dataset.i]);
});
$("#mThumbs").addEventListener("click", e => {
  if (e.target.tagName !== "IMG") return;
  $("#mImg").src = e.target.src;
  $("#mThumbs").querySelectorAll("img").forEach(t => t.classList.toggle("is-on", t === e.target));
});
$("#mClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

/* 年齢確認 */
const age = $("#age");
let verified = false;
try { verified = localStorage.getItem("ageVerified") === "true"; } catch (_) {}
if (!verified) { age.hidden = false; document.body.classList.add("lock"); }
$("#ageYes").addEventListener("click", () => {
  try { localStorage.setItem("ageVerified", "true"); } catch (_) {}
  age.hidden = true; document.body.classList.remove("lock");
});
$("#ageNo").addEventListener("click", () => { location.href = "https://www.google.com"; });

/* ヘッダー */
const header = $("#header");
const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 10);
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* 下部ボタン：最後のCONTACTが見えている間は重複するので隠す */
const dock = document.querySelector(".dock");
new IntersectionObserver(es => es.forEach(e => dock.classList.toggle("is-hidden", e.isIntersecting)), { threshold: 0.5 })
  .observe(document.querySelector(".cta__body"));

/* スクロール表示 */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
