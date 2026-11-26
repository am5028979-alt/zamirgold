/* Zamir Gold — storefront behaviour */
const $ = (s, r = document) => r.querySelector(s);
const fmt = n => n.toLocaleString("en-AE", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = n => `<small>${SHOP.currency}</small>${fmt(n)}`;
const priceOf = p => Math.round((p.weight * RATES[p.karat] + p.making) * 100) / 100;
const byId = id => PRODUCTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- product artwork (used until real photos are added) ---------- */
let artN = 0;
function art(p) {
  if (p.image) return `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">`;
  const g = `g${++artN}`, G = `url(#${g})`, D = `url(#${g}d)`;
  const defs = `<defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8a6a22"/><stop offset=".3" stop-color="#e3c268"/><stop offset=".5" stop-color="#fff5cf"/><stop offset=".72" stop-color="#d2a945"/><stop offset="1" stop-color="#7a5c1a"/></linearGradient>
    <linearGradient id="${g}d" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d5117"/><stop offset=".5" stop-color="#c9a244"/><stop offset="1" stop-color="#5a4210"/></linearGradient></defs>`;
  const shapes = {
    ring: `<ellipse cx="100" cy="112" rx="58" ry="62" fill="none" stroke="${D}" stroke-width="15"/><ellipse cx="100" cy="108" rx="58" ry="62" fill="none" stroke="${G}" stroke-width="11"/>
           <path d="M78 44 100 22l22 22-22 20z" fill="${G}" stroke="#fff5cf" stroke-width=".8"/><path d="M78 44h44M100 22v42" stroke="#8a6a22" stroke-width=".8"/>`,
    bangle: `<ellipse cx="88" cy="104" rx="66" ry="60" fill="none" stroke="${D}" stroke-width="17"/><ellipse cx="88" cy="100" rx="66" ry="60" fill="none" stroke="${G}" stroke-width="13"/>
             <ellipse cx="116" cy="108" rx="60" ry="54" fill="none" stroke="${G}" stroke-width="9" opacity=".92"/>`,
    necklace: `<path d="M26 26c6 84 40 122 74 122s68-38 74-122" fill="none" stroke="${G}" stroke-width="4.5" stroke-dasharray="2 5" stroke-linecap="round"/>
               <path d="M38 26c6 70 34 104 62 104s56-34 62-104" fill="none" stroke="${D}" stroke-width="2"/>
               <path d="M100 146c-16 20-16 36 0 44 16-8 16-24 0-44z" fill="${G}"/><circle cx="100" cy="172" r="5" fill="#fff5cf" opacity=".85"/>`,
    earrings: [58, 142].map(x => `<circle cx="${x}" cy="40" r="9" fill="${G}"/><path d="M${x} 49v20" stroke="${D}" stroke-width="2.5"/>
               <path d="M${x} 66c-26 34-26 70 0 86 26-16 26-52 0-86z" fill="${G}"/><path d="M${x} 86c-12 20-12 40 0 50" fill="none" stroke="#fff5cf" stroke-width="1.4" opacity=".7"/>`).join(""),
    band: `<ellipse cx="100" cy="106" rx="62" ry="64" fill="none" stroke="${D}" stroke-width="22"/><ellipse cx="100" cy="100" rx="62" ry="64" fill="none" stroke="${G}" stroke-width="18"/>
           <ellipse cx="100" cy="100" rx="62" ry="64" fill="none" stroke="#fff5cf" stroke-width="1" opacity=".5"/>`,
    chain: `<path d="M22 22c4 96 42 150 78 150s74-54 78-150" fill="none" stroke="${G}" stroke-width="7" stroke-dasharray="9 4" stroke-linecap="round"/>
            <path d="M44 22c4 76 30 116 56 116s52-40 56-116" fill="none" stroke="${D}" stroke-width="5" stroke-dasharray="7 4" stroke-linecap="round"/>`,
    pendant: `<path d="M60 14c8 30 24 44 40 50 16-6 32-20 40-50" fill="none" stroke="${D}" stroke-width="2.5" stroke-dasharray="2 4"/>
              <rect x="94" y="58" width="12" height="18" rx="6" fill="none" stroke="${G}" stroke-width="4"/><circle cx="100" cy="126" r="52" fill="${D}"/><circle cx="100" cy="123" r="52" fill="${G}"/>
              <circle cx="100" cy="123" r="42" fill="none" stroke="#7a5c1a" stroke-width="1.2" stroke-dasharray="2 4"/><path d="M82 136c10-34 26-34 36 0M88 122h24" fill="none" stroke="#6d5117" stroke-width="3" stroke-linecap="round"/>`,
    heart: `<path d="M60 14c8 30 24 44 40 50 16-6 32-20 40-50" fill="none" stroke="${D}" stroke-width="2.5" stroke-dasharray="2 4"/>
            <rect x="94" y="58" width="12" height="18" rx="6" fill="none" stroke="${G}" stroke-width="4"/>
            <path d="M100 180C40 138 44 84 76 82c12 0 20 8 24 18 4-10 12-18 24-18 32 2 36 56-24 98z" fill="${G}" stroke="${D}" stroke-width="3"/><path d="M70 104c2-8 8-12 14-12" fill="none" stroke="#fff5cf" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>`,
    hoops: [62, 138].map(x => `<circle cx="${x}" cy="104" r="42" fill="none" stroke="${D}" stroke-width="11"/><circle cx="${x}" cy="100" r="42" fill="none" stroke="${G}" stroke-width="8"/>`).join(""),
    jhumka: [58, 142].map(x => `<circle cx="${x}" cy="38" r="12" fill="${G}"/><circle cx="${x}" cy="38" r="5" fill="#7a5c1a" opacity=".5"/><path d="M${x} 50v14" stroke="${D}" stroke-width="3"/>
            <path d="M${x - 34} 122c0-36 14-58 34-58s34 22 34 58z" fill="${G}" stroke="${D}" stroke-width="1.5"/><path d="M${x - 26} 108h52M${x - 20} 92h40" stroke="#7a5c1a" stroke-width="1" opacity=".6"/>
            ${[-28, -14, 0, 14, 28].map(o => `<circle cx="${x + o}" cy="132" r="5.5" fill="${G}"/>`).join("")}`).join(""),
    bracelet: `<ellipse cx="100" cy="100" rx="74" ry="58" fill="none" stroke="${D}" stroke-width="12" stroke-dasharray="14 5" stroke-linecap="round"/>
               <ellipse cx="100" cy="96" rx="74" ry="58" fill="none" stroke="${G}" stroke-width="9" stroke-dasharray="14 5" stroke-linecap="round"/>
               <path d="M100 154v10" stroke="${D}" stroke-width="3"/><circle cx="100" cy="176" r="12" fill="${G}"/>`,
    set: `<path d="M40 16c4 70 30 104 60 104s56-34 60-104" fill="none" stroke="${G}" stroke-width="10" stroke-dasharray="3 5" stroke-linecap="round"/>
          <path d="M54 16c4 56 22 84 46 84s42-28 46-84" fill="none" stroke="${D}" stroke-width="3"/>
          ${[[62, 96], [80, 112], [100, 118], [120, 112], [138, 96]].map(([cx, cy], i) => `<path d="M${cx} ${cy}c-${i == 2 ? 13 : 8} ${i == 2 ? 18 : 12}-${i == 2 ? 13 : 8} ${i == 2 ? 32 : 22} 0 ${i == 2 ? 40 : 26} ${i == 2 ? 13 : 8}-${i == 2 ? 8 : 4} ${i == 2 ? 13 : 8}-${i == 2 ? 22 : 14} 0-${i == 2 ? 40 : 26}z" fill="${G}"/>`).join("")}
          ${[22, 178].map(x => `<circle cx="${x}" cy="140" r="6" fill="${G}"/><path d="M${x} 146c-11 14-11 30 0 38 11-8 11-24 0-38z" fill="${G}"/>`).join("")}`,
    bar: `<path d="M44 30h112l14 150H30z" fill="${D}"/><path d="M50 36h100l12 138H38z" fill="${G}"/>
          <rect x="62" y="56" width="76" height="98" rx="4" fill="none" stroke="#7a5c1a" stroke-width="1.2" opacity=".7"/>
          <text x="100" y="92" text-anchor="middle" font-family="Georgia,serif" font-size="15" letter-spacing="3" fill="#6d5117">ZAMIR</text>
          <text x="100" y="112" text-anchor="middle" font-family="Georgia,serif" font-size="11" letter-spacing="3" fill="#6d5117">GOLD</text>
          <text x="100" y="140" text-anchor="middle" font-family="Georgia,serif" font-size="12" letter-spacing="2" fill="#6d5117">${p.weight} g · 999.9</text>`,
    coin: `<circle cx="100" cy="104" r="78" fill="${D}"/><circle cx="100" cy="100" r="78" fill="${G}"/>
           <circle cx="100" cy="100" r="66" fill="none" stroke="#7a5c1a" stroke-width="1.2" stroke-dasharray="1.5 4"/><circle cx="100" cy="100" r="56" fill="none" stroke="#7a5c1a" stroke-width="1"/>
           <text x="100" y="118" text-anchor="middle" font-family="Georgia,serif" font-size="58" fill="#6d5117">Z</text>`,
  };
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${esc(p.name)}">${defs}${shapes[p.art] || shapes.coin}</svg>`;
}

/* ---------- static content ---------- */
const tick = Object.entries(RATES).map(([k, v]) => `<span>Gold ${k}<b>${SHOP.currency} ${fmt(v)} / g</b></span>`).join("")
  + `<span>Insured delivery across the UAE</span><span>Collect in store, Dubai</span>`;
$("#ticker").innerHTML = tick + tick;
$("#rateCards").innerHTML = Object.entries(RATES).map(([k, v]) => `<div class="rate"><span>${k}</span><b>${fmt(v)}</b><small>${SHOP.currency} per gram</small></div>`).join("");
$("#calcK").innerHTML = Object.keys(RATES).map(k => `<option>${k}</option>`).join("");
const calc = () => { const w = Math.max(0, parseFloat($("#calcW").value) || 0); $("#calcOut").innerHTML = `<small>Gold value</small>${SHOP.currency} ${fmt(w * RATES[$("#calcK").value])}`; };
$("#calcW").oninput = $("#calcK").onchange = calc; calc();
$("#vAddress").textContent = SHOP.address;
$("#vHours").innerHTML = SHOP.hours.map(h => `${esc(h[0])}<br><span style="color:var(--muted)">${esc(h[1])}</span>`).join("<br>");
$("#vContact").innerHTML = `<a href="tel:${esc(SHOP.phone.replace(/[^+\d]/g, ""))}">${esc(SHOP.phone)}</a><br><a href="mailto:${esc(SHOP.email)}">${esc(SHOP.email)}</a>`;
$("#year").textContent = new Date().getFullYear();

/* ---------- catalogue ---------- */
let filter = "All", karat = "Any", sort = "featured";
function renderFilters() {
  $("#filters").innerHTML = CATEGORIES.map(c => `<button class="chip ${c === filter ? "on" : ""}" role="tab" aria-selected="${c === filter}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}
function renderGrid() {
  const list = PRODUCTS.filter(p => (filter === "All" || p.cat === filter) && (karat === "Any" || p.karat === karat));
  if (sort === "low") list.sort((a, b) => priceOf(a) - priceOf(b));
  if (sort === "high") list.sort((a, b) => priceOf(b) - priceOf(a));
  if (sort === "light") list.sort((a, b) => a.weight - b.weight);
  $("#count").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;
  if (!list.length) return $("#grid").innerHTML = `<div class="empty" style="grid-column:1/-1"><b>Nothing in this purity yet</b>Try another karat or category.</div>`;
  $("#grid").innerHTML = list.map((p, i) => `
    <article class="card" style="animation-delay:${Math.min(i, 11) * 45}ms">
      ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ""}
      <button class="card-art" data-view="${p.id}" aria-label="View ${esc(p.name)}">${art(p)}</button>
      <div class="card-body">
        <span class="meta">${p.karat} · ${p.weight} g</span>
        <h3>${esc(p.name)}</h3>
        <div class="card-foot"><span class="price">${money(priceOf(p))}</span>
        <button class="add" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">+</button></div>
      </div>
    </article>`).join("");
}
$("#fKarat").innerHTML = ["Any", ...Object.keys(RATES)].map(k => `<option value="${k}">${k === "Any" ? "All purities" : k}</option>`).join("");
$("#fKarat").onchange = e => { karat = e.target.value; renderGrid(); };
$("#fSort").onchange = e => { sort = e.target.value; renderGrid(); };
renderFilters(); renderGrid();

/* ---------- bag ---------- */
let bag = {};
try { bag = JSON.parse(localStorage.getItem("zg-bag")) || {}; } catch { }
for (const id in bag) if (!byId(id)) delete bag[id];
const save = () => { try { localStorage.setItem("zg-bag", JSON.stringify(bag)); } catch { } };
const totals = () => {
  const sub = Object.entries(bag).reduce((s, [id, q]) => s + priceOf(byId(id)) * q, 0);
  const vat = Math.round(sub * SHOP.vatRate * 100) / 100;
  return { sub, vat, total: sub + vat, count: Object.values(bag).reduce((a, b) => a + b, 0) };
};
const sumRows = t => `<div class="row"><span>Subtotal</span><span>${SHOP.currency} ${fmt(t.sub)}</span></div>
  <div class="row"><span>VAT (${SHOP.vatRate * 100}%)</span><span>${SHOP.currency} ${fmt(t.vat)}</span></div>
  <div class="row total"><span>Total</span><span>${SHOP.currency} ${fmt(t.total)}</span></div>`;

function renderBag() {
  const t = totals();
  $("#bagCount").textContent = t.count;
  const ids = Object.keys(bag);
  $("#bagItems").innerHTML = ids.length ? ids.map(id => {
    const p = byId(id);
    return `<div class="line"><div class="line-art">${art(p)}</div>
      <div><h4>${esc(p.name)}</h4><span class="meta">${p.karat} · ${p.weight} g</span><br>
        <span class="qty"><button data-q="-1" data-id="${id}" aria-label="Decrease">−</button><span>${bag[id]}</span><button data-q="1" data-id="${id}" aria-label="Increase">+</button></span></div>
      <div><span class="price">${money(priceOf(p) * bag[id])}</span><button class="rm" data-rm="${id}">Remove</button></div></div>`;
  }).join("") : `<div class="empty"><b>Your bag is empty</b>Add a piece from the collection to begin.</div>`;
  $("#bagFoot").innerHTML = ids.length ? sumRows(t) + `<button class="btn btn-gold" id="goCheckout">Checkout</button>` : "";
  save();
}
function add(id, n = 1) { bag[id] = (bag[id] || 0) + n; if (bag[id] <= 0) delete bag[id]; renderBag(); }
const openBag = on => { $("#drawer").classList.toggle("open", on); $("#drawer").setAttribute("aria-hidden", !on); $("#scrim").hidden = !on; lock(); };
const lock = () => document.body.classList.toggle("lock", $("#drawer").classList.contains("open") || !$("#modal").hidden);
let toastT; const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200); };
renderBag();

/* ---------- modal: product view ---------- */
const openModal = html => { $("#modalCard").innerHTML = `<button class="x" data-close aria-label="Close">×</button>` + html; $("#modal").hidden = false; lock(); };
const closeModal = () => { $("#modal").hidden = true; lock(); };
function viewProduct(id) {
  const p = byId(id), gold = p.weight * RATES[p.karat];
  openModal(`<div class="pv"><div class="pv-art">${art(p)}</div><div class="pv-info">
    <span class="meta">${esc(p.cat)} · ${p.karat} · ${p.weight} g</span><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
    <div class="breakdown">
      <div class="row"><span>Gold value (${p.weight} g × ${fmt(RATES[p.karat])})</span><span>${fmt(gold)}</span></div>
      <div class="row"><span>Making charge</span><span>${fmt(p.making)}</span></div>
      <div class="row total"><span>Price</span><span>${SHOP.currency} ${fmt(priceOf(p))}</span></div>
      <span class="meta">Excludes ${SHOP.vatRate * 100}% VAT</span></div>
    <button class="btn btn-gold" data-add="${p.id}" data-then="bag">Add to bag</button></div></div>`);
}

/* ---------- modal: checkout ---------- */
function checkout() {
  openBag(false);
  const t = totals();
  openModal(`<form class="co" id="coForm">
    <div><p class="eyebrow">Checkout</p><h3>Almost <em>yours.</em></h3></div>
    <div class="co-grid">
      <label>Full name<input name="name" required autocomplete="name"></label>
      <label>Mobile<input name="phone" required type="tel" autocomplete="tel" placeholder="+971"></label>
      <label class="wide">Email<input name="email" type="email" required autocomplete="email"></label>
    </div>
    <p class="legend">Receive it</p>
    <div class="opts">
      <label class="opt"><input type="radio" name="ship" value="Collect in store" checked><b>Collect in store</b>Ready at our Dubai counter. Bring your ID.</label>
      <label class="opt"><input type="radio" name="ship" value="Insured delivery"><b>Insured delivery</b>Signed-for delivery within the UAE.</label>
    </div>
    <label class="wide" id="addrWrap" hidden>Delivery address<input name="address" autocomplete="street-address"></label>
    <p class="legend">Pay</p>
    <div class="opts">
      <label class="opt"><input type="radio" name="pay" value="Card" checked><b>Card</b>Visa, Mastercard, Apple Pay — secure hosted payment.</label>
      <label class="opt"><input type="radio" name="pay" value="WhatsApp"><b>Order on WhatsApp</b>Send the order to the shop and pay by link or in store.</label>
    </div>
    <div class="co-sum">${sumRows(t)}</div>
    <button class="btn btn-gold" type="submit">Place order · ${SHOP.currency} ${fmt(t.total)}</button>
    <p class="note">Design preview — no payment is taken yet. The card option will hand over to your payment provider once it is connected.</p>
  </form>`);
  const f = $("#coForm");
  f.onchange = () => { const d = f.ship.value === "Insured delivery"; $("#addrWrap").hidden = !d; f.address.required = d; };
  f.onsubmit = e => {
    e.preventDefault();
    const ref = "ZG-" + Date.now().toString(36).toUpperCase().slice(-6);
    const lines = Object.entries(bag).map(([id, q]) => { const p = byId(id); return `• ${q} × ${p.name} (${p.karat}, ${p.weight} g) — ${SHOP.currency} ${fmt(priceOf(p) * q)}`; });
    const viaWa = f.pay.value === "WhatsApp";
    if (viaWa && SHOP.whatsapp) {
      const msg = [`Order ${ref} — ${SHOP.name}`, ...lines, `Total incl. VAT: ${SHOP.currency} ${fmt(t.total)}`, `Name: ${f.name.value}`, `Receive: ${f.ship.value}${f.address.value ? " — " + f.address.value : ""}`].join("\n");
      window.open(`https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    }
    bag = {}; renderBag();
    openModal(`<div class="done"><div class="seal">✓</div><p class="eyebrow">Order ${ref}</p><h3>Thank you.</h3>
      <p>${viaWa ? "Your order has been prepared for WhatsApp — the shop will confirm the rate and arrange payment." : "This is where the customer is taken to the secure card payment page, then returned here with a receipt."}</p>
      <p class="note">Design preview — nothing was charged.</p><button class="btn btn-ghost" data-close>Continue browsing</button></div>`);
  };
}

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const t = e.target.closest("[data-cat],[data-add],[data-view],[data-q],[data-rm],[data-close],#openBag,#goCheckout,#scrim");
  if (e.target === $("#modal")) return closeModal();
  if (!t) return;
  if (t.dataset.cat) { filter = t.dataset.cat; $("#fKarat").innerHTML = ["Any", ...Object.keys(RATES)].map(k => `<option value="${k}">${k === "Any" ? "All purities" : k}</option>`).join("");
$("#fKarat").onchange = e => { karat = e.target.value; renderGrid(); };
$("#fSort").onchange = e => { sort = e.target.value; renderGrid(); };
renderFilters(); renderGrid(); }
  else if (t.dataset.add) { add(t.dataset.add); toast(`${byId(t.dataset.add).name} added to bag`); if (t.dataset.then) { closeModal(); openBag(true); } }
  else if (t.dataset.view) viewProduct(t.dataset.view);
  else if (t.dataset.q) add(t.dataset.id, +t.dataset.q);
  else if (t.dataset.rm) { delete bag[t.dataset.rm]; renderBag(); }
  else if (t.id === "openBag") openBag(true);
  else if (t.id === "goCheckout") checkout();
  else { closeModal(); openBag(false); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeModal(); openBag(false); } });
addEventListener("scroll", () => $("#nav").classList.toggle("solid", scrollY > 30), { passive: true });
const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add("in"), io.unobserve(x.target))), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* ---------- hero gold dust ---------- */
(() => {
  const c = $("#dust"), x = c.getContext("2d");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let w, h, P = [], mx = .5, my = .5;
  const size = () => { const r = devicePixelRatio || 1; w = c.clientWidth; h = c.clientHeight; c.width = w * r; c.height = h * r; x.setTransform(r, 0, 0, r, 0, 0); };
  const mk = () => ({ x: Math.random() * w, y: Math.random() * h, z: Math.random(), s: Math.random() * 1.6 + .3, p: Math.random() * 6.28 });
  size(); P = Array.from({ length: Math.min(150, Math.round(w / 9)) }, mk);
  addEventListener("resize", size);
  addEventListener("pointermove", e => { mx = e.clientX / innerWidth; my = e.clientY / innerHeight; }, { passive: true });
  (function frame(t) {
    x.clearRect(0, 0, w, h);
    for (const p of P) {
      p.y -= .12 + p.z * .35; p.x += Math.sin(t / 1800 + p.p) * .18 + (mx - .5) * p.z * .5;
      if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
      const a = (.25 + p.z * .6) * (.6 + .4 * Math.sin(t / 500 + p.p));
      x.fillStyle = `rgba(${230 + p.z * 25 | 0},${190 + p.z * 40 | 0},${100 + p.z * 70 | 0},${a})`;
      x.beginPath(); x.arc(p.x, p.y + (my - .5) * p.z * 14, p.s * (.5 + p.z), 0, 6.28); x.fill();
    }
    requestAnimationFrame(frame);
  })(0);
})();
