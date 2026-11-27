// Views — merender halaman dari data.js. Semua teks dan angka berasal dari data.

import { DEALS, CATEGORIES, STORES, CHECKED_DATE, discountPct, signalOf, storeName, formatPrice } from "./data.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function signalBadge(d) {
  const sig = signalOf(d);
  const pct = discountPct(d);
  if (sig === "asli") {
    return `<span class="badge badge-asli">Deal Asli · −${pct}%</span>`;
  }
  return `<span class="badge badge-cek">Cek Dulu · −${pct}%</span>`;
}

export function dealCard(d) {
  return `<article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="card-cat">${esc(d.category)}</span>
      ${signalBadge(d)}
    </div>
    <h3 class="card-name">${esc(d.name)}</h3>
    <p class="card-store">${esc(storeName(d.store))} · dicek ${CHECKED_DATE}</p>
    <p class="card-prices">
      <span class="sale">${formatPrice(d.sale, d.currency)}</span>
      <span class="usual"><s>${formatPrice(d.usual, d.currency)}</s></span>
    </p>
    <p class="card-save">Hemat ${formatPrice(d.usual - d.sale, d.currency)}</p>
    <div class="card-actions">
      <a class="btn btn-detail" href="#/deal/${d.id}">Lihat Detail</a>
      <a class="btn btn-store" href="${esc(d.url)}" target="_blank" rel="noopener">Lihat di Toko ↗</a>
    </div>
  </article>`;
}

export function renderHome() {
  const sorted = [...DEALS].sort((a, b) => discountPct(b) - discountPct(a));
  const featured = sorted.slice(0, 4);
  const topStrip = sorted.slice(0, 6);
  const asliCount = DEALS.filter((d) => signalOf(d) === "asli").length;
  const biggest = sorted[0];
  return `
  <section class="hero">
    <p class="hero-kicker">BLACK FRIDAY 2026 · CYBER MONDAY 30 NOVEMBER</p>
    <h1>Deal Finder <span>Black Friday</span></h1>
    <p class="hero-sub">${DEALS.length} deal nyata yang kami cek sendiri harganya pada ${CHECKED_DATE} — bukan daftar diskon asal tempel. Setiap deal dinilai: Deal Asli atau Cek Dulu.</p>
    <p class="hero-stats"><strong>${DEALS.length} deal</strong> · <strong>${asliCount} Deal Asli</strong> · diskon terbesar <strong>−${discountPct(biggest)}%</strong> (${esc(biggest.name)})</p>
    <p><a class="btn btn-big" href="#/deals">Lihat Semua Deal</a> <a class="btn btn-ghost" href="#/cara-kerja">Cara Kami Mengecek</a></p>
  </section>
  <section>
    <h2>Deal Pilihan Hari Ini</h2>
    <div class="grid">${featured.map(dealCard).join("")}</div>
  </section>
  <section>
    <h2>Diskon Terbesar</h2>
    <ol class="top-list">
      ${topStrip.map((d, i) => `<li><a href="#/deal/${d.id}"><span class="rank">${i + 1}</span> ${esc(d.name)} <strong>−${discountPct(d)}%</strong> · ${formatPrice(d.sale, d.currency)}</a></li>`).join("")}
    </ol>
  </section>
  <section>
    <h2>Jelajahi Berdasarkan Kategori</h2>
    <div class="chips">
      ${CATEGORIES.map((c) => {
        const n = DEALS.filter((d) => d.category === c).length;
        return `<a class="chip" href="#/kategori/${encodeURIComponent(c)}">${esc(c)} <span>(${n})</span></a>`;
      }).join("")}
    </div>
  </section>
  <section class="note">
    <p><strong>Catatan jujur:</strong> harga bisa berubah sewaktu-waktu dan stok bisa habis. Semua harga di atas dicek ${CHECKED_DATE}; klik “Lihat di Toko” untuk harga terbaru sebelum checkout. Tautan toko membawa ke halaman pencarian toko untuk produk itu (Amazon memblokir pengambilan halaman produk langsung).</p>
  </section>`;
}

export function renderDeals(state) {
  const q = (state.q || "").toLowerCase();
  let list = DEALS.filter((d) => {
    if (state.category && d.category !== state.category) return false;
    if (state.store && d.store !== state.store) return false;
    if (state.band === "20plus" && discountPct(d) < 20) return false;
    if (state.band === "under20" && discountPct(d) >= 20) return false;
    if (state.signal && signalOf(d) !== state.signal) return false;
    if (q && !(d.name.toLowerCase().includes(q) || storeName(d.store).toLowerCase().includes(q))) return false;
    return true;
  });
  if (state.sort === "price-asc") list = [...list].sort((a, b) => (a.currency === "USD" ? a.sale : a.sale / 18374) - (b.currency === "USD" ? b.sale : b.sale / 18374));
  else if (state.sort === "price-desc") list = [...list].sort((a, b) => (b.currency === "USD" ? b.sale : b.sale / 18374) - (a.currency === "USD" ? a.sale : a.sale / 18374));
  else if (state.sort === "save-desc") list = [...list].sort((a, b) => ((b.usual - b.sale) / (b.currency === "USD" ? 1 : 18374)) - ((a.usual - a.sale) / (a.currency === "USD" ? 1 : 18374)));
  else list = [...list].sort((a, b) => discountPct(b) - discountPct(a));

  const catOpts = `<option value="">Semua kategori</option>` + CATEGORIES.map((c) => `<option value="${esc(c)}" ${state.category === c ? "selected" : ""}>${esc(c)}</option>`).join("");
  const storeOpts = `<option value="">Semua toko</option>` + STORES.map((s) => `<option value="${s.key}" ${state.store === s.key ? "selected" : ""}>${esc(s.name)}</option>`).join("");
  return `
  <section>
    <h1>Semua Deal <span class="count">${list.length} dari ${DEALS.length}</span></h1>
    <div class="filters">
      <input id="f-search" type="search" placeholder="Cari produk atau toko…" value="${esc(state.q || "")}" aria-label="Cari deal">
      <select id="f-category" aria-label="Filter kategori">${catOpts}</select>
      <select id="f-store" aria-label="Filter toko">${storeOpts}</select>
      <select id="f-band" aria-label="Filter diskon">
        <option value="">Semua diskon</option>
        <option value="20plus" ${state.band === "20plus" ? "selected" : ""}>Diskon 20% ke atas</option>
        <option value="under20" ${state.band === "under20" ? "selected" : ""}>Diskon di bawah 20%</option>
      </select>
      <select id="f-signal" aria-label="Filter sinyal">
        <option value="">Semua sinyal</option>
        <option value="asli" ${state.signal === "asli" ? "selected" : ""}>Deal Asli saja</option>
        <option value="cek" ${state.signal === "cek" ? "selected" : ""}>Cek Dulu saja</option>
      </select>
      <select id="f-sort" aria-label="Urutkan">
        <option value="discount" ${state.sort === "discount" ? "selected" : ""}>Diskon terbesar</option>
        <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Harga termurah</option>
        <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Harga termahal</option>
        <option value="save-desc" ${state.sort === "save-desc" ? "selected" : ""}>Hemat terbesar</option>
      </select>
      <button id="f-reset" class="btn btn-ghost" type="button">Reset</button>
    </div>
    ${list.length === 0 ? `<p class="empty">Tidak ada deal yang cocok. Coba kata kunci atau filter lain.</p>` : `<div class="grid">${list.map(dealCard).join("")}</div>`}
  </section>`;
}

export function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) return `<section><h1>Deal tidak ditemukan</h1><p><a href="#/deals">Kembali ke Semua Deal</a></p></section>`;
  const sig = signalOf(d);
  const pct = discountPct(d);
  const sameCat = DEALS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 3);
  return `
  <section class="detail">
    <p><a href="#/deals">← Semua Deal</a> · <a href="#/kategori/${encodeURIComponent(d.category)}">${esc(d.category)}</a></p>
    <h1>${esc(d.name)}</h1>
    <p class="detail-store">${esc(storeName(d.store))} · dicek ${CHECKED_DATE}</p>
    ${signalBadge(d)}
    <div class="price-box">
      <p><span class="label">Harga jual</span> <strong class="sale big">${formatPrice(d.sale, d.currency)}</strong></p>
      <p><span class="label">Harga biasa</span> <s>${formatPrice(d.usual, d.currency)}</s></p>
      <p><span class="label">Hemat</span> <strong>${formatPrice(d.usual - d.sale, d.currency)} (${pct}%)</strong></p>
    </div>
    <h2>Kenapa sinyalnya ${sig === "asli" ? "Deal Asli" : "Cek Dulu"}?</h2>
    <p>${esc(d.note)}</p>
    <p>${sig === "asli"
      ? "Diskonnya 20% atau lebih dari harga biasa yang terverifikasi — ini potongan yang nyata, bukan harga yang dinaikkan dulu baru didiskon."
      : "Diskonnya di bawah 20% atau harga biasanya sudah mendekati harga pasaran — masih bisa dibeli, tapi bandingkan dulu dengan toko lain sebelum checkout."}</p>
    <p><a class="btn btn-big" href="${esc(d.url)}" target="_blank" rel="noopener">Lihat di ${esc(storeName(d.store))} ↗</a></p>
    <p class="note">Harga dicek ${CHECKED_DATE} dan bisa berubah. Tautan toko membawa ke halaman pencarian toko untuk produk ini.</p>
    ${sameCat.length ? `<h2>Deal Serupa di ${esc(d.category)}</h2><div class="grid">${sameCat.map(dealCard).join("")}</div>` : ""}
  </section>`;
}

export function renderCategories() {
  return `
  <section>
    <h1>Kategori</h1>
    <div class="cat-list">
      ${CATEGORIES.map((c) => {
        const items = DEALS.filter((d) => d.category === c);
        const best = [...items].sort((a, b) => discountPct(b) - discountPct(a))[0];
        return `<article class="cat-card">
          <h2><a href="#/kategori/${encodeURIComponent(c)}">${esc(c)}</a> <span class="count">(${items.length})</span></h2>
          <p>Diskon terbesar: <a href="#/deal/${best.id}">${esc(best.name)} −${discountPct(best)}%</a></p>
          <p>${items.slice(0, 3).map((d) => `<a href="#/deal/${d.id}">${esc(d.name)}</a>`).join(" · ")}</p>
        </article>`;
      }).join("")}
    </div>
  </section>`;
}

export function renderCategoryPage(category) {
  const items = DEALS.filter((d) => d.category === category);
  if (!items.length) return `<section><h1>Kategori tidak ditemukan</h1><p><a href="#/kategori">Kembali ke Kategori</a></p></section>`;
  return `
  <section>
    <p><a href="#/kategori">← Semua Kategori</a></p>
    <h1>${esc(category)} <span class="count">(${items.length})</span></h1>
    <div class="grid">${[...items].sort((a, b) => discountPct(b) - discountPct(a)).map(dealCard).join("")}</div>
  </section>`;
}

export function renderStores() {
  return `
  <section>
    <h1>Toko</h1>
    <div class="cat-list">
      ${STORES.map((s) => {
        const items = DEALS.filter((d) => d.store === s.key);
        if (!items.length) return "";
        const asli = items.filter((d) => signalOf(d) === "asli").length;
        return `<article class="cat-card">
          <h2>${esc(s.name)} <span class="count">(${items.length} deal)</span></h2>
          <p>${esc(s.note)}</p>
          <p>${asli} Deal Asli dari ${items.length} deal.</p>
          <p>${items.slice(0, 4).map((d) => `<a href="#/deal/${d.id}">${esc(d.name)}</a>`).join(" · ")}</p>
          <p><a class="btn btn-ghost" href="#/deals" data-store="${s.key}">Lihat deal ${esc(s.name)}</a></p>
        </article>`;
      }).join("")}
    </div>
  </section>`;
}

export function renderHow() {
  return `
  <section class="how">
    <h1>Cara Kerja</h1>
    <h2>Bagaimana deal ini ditemukan dan dicek?</h2>
    <ol>
      <li><strong>Dicari saat Black Friday.</strong> Agen kami menelusuri promo Black Friday dan Cyber Monday yang sedang berjalan pada Jumat 27 November 2026 — halaman promo resmi toko dan liputan deal dari media yang melacak harga.</li>
      <li><strong>Harga jual dicatat apa adanya.</strong> Harga jual adalah harga yang tercantum toko pada 27 November 2026, bukan perkiraan.</li>
      <li><strong>Harga biasa dibandingkan.</strong> Harga biasa adalah harga normal produk sebelum promo (harga resmi / harga tercantum toko sebelum diskon). Untuk marketplace Indonesia, harga biasa adalah rata-rata harga pasaran yang tercantum di halaman pencarian toko.</li>
      <li><strong>Tidak ada harga yang dikarang.</strong> Kalau sebuah harga tidak bisa diverifikasi dari sumber yang bisa dibaca, produk itu tidak masuk daftar.</li>
    </ol>
    <h2>Apa arti sinyalnya?</h2>
    <p><span class="badge badge-asli">Deal Asli</span> — diskon 20% atau lebih dari harga biasa yang terverifikasi. Ini potongan yang nyata.</p>
    <p><span class="badge badge-cek">Cek Dulu</span> — diskon di bawah 20%, atau harga biasanya sudah mendekati harga pasaran. Masih boleh dibeli, tapi bandingkan dulu dengan toko lain dan periksa syarat promonya (misalnya tukar tambah atau pembelian paket).</p>
    <h2>Yang perlu diingat sebelum checkout</h2>
    <ul>
      <li>Harga dicek ${CHECKED_DATE} dan bisa berubah sewaktu-waktu; stok bisa habis.</li>
      <li>Harga Amazon, Best Buy, dan Walmart dalam dolar AS, belum termasuk ongkir dan pajak impor ke Indonesia.</li>
      <li>Pengurutan harga memakai kurs acuan Rp18.374 per US$ (27 Nov 2026).</li>
      <li>Tautan toko membawa ke halaman pencarian toko untuk produk itu, karena Amazon memblokir pengambilan halaman produk langsung.</li>
    </ul>
    <p><a class="btn btn-big" href="#/deals">Lihat Semua Deal</a></p>
  </section>`;
}
