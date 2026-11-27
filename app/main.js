// Main — router hash + state filter/sort + pengikat kontrol.

import { DEALS } from "./data.js";
import { renderHome, renderDeals, renderDetail, renderCategories, renderCategoryPage, renderStores, renderHow } from "./views.js";

const root = document.getElementById("app");
const state = { q: "", category: "", store: "", band: "", signal: "", sort: "discount" };

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(2);
  const [page, ...rest] = path.split("/");
  document.querySelectorAll("nav a").forEach((a) => {
    const target = a.getAttribute("href") || "";
    a.classList.toggle("active", target === "#/" + page || (page === "" && target === "#/"));
  });
  if (page === "" || page === undefined) {
    root.innerHTML = renderHome();
  } else if (page === "deals") {
    root.innerHTML = renderDeals(state);
    bindFilters();
  } else if (page === "deal" && rest[0]) {
    root.innerHTML = renderDetail(decodeURIComponent(rest[0]));
  } else if (page === "kategori" && rest[0]) {
    root.innerHTML = renderCategoryPage(decodeURIComponent(rest[0]));
  } else if (page === "kategori") {
    root.innerHTML = renderCategories();
  } else if (page === "toko") {
    root.innerHTML = renderStores();
    root.querySelectorAll("[data-store]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        state.store = a.getAttribute("data-store") || "";
        state.category = "";
        window.location.hash = "#/deals";
      });
    });
  } else if (page === "cara-kerja") {
    root.innerHTML = renderHow();
  } else {
    root.innerHTML = renderHome();
  }
  window.scrollTo(0, 0);
}

function rerenderDeals() {
  root.innerHTML = renderDeals(state);
  bindFilters();
  const input = document.getElementById("f-search");
  if (input) {
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  }
}

function bindFilters() {
  const search = document.getElementById("f-search");
  const category = document.getElementById("f-category");
  const store = document.getElementById("f-store");
  const band = document.getElementById("f-band");
  const signal = document.getElementById("f-signal");
  const sort = document.getElementById("f-sort");
  const reset = document.getElementById("f-reset");
  if (!search) return;
  search.addEventListener("input", () => {
    state.q = search.value;
    root.innerHTML = renderDeals(state);
    bindFilters();
    const input = document.getElementById("f-search");
    input.focus();
    input.setSelectionRange(input.value.length, input.value.length);
  });
  category.addEventListener("change", () => { state.category = category.value; rerenderDeals(); });
  store.addEventListener("change", () => { state.store = store.value; rerenderDeals(); });
  band.addEventListener("change", () => { state.band = band.value; rerenderDeals(); });
  signal.addEventListener("change", () => { state.signal = signal.value; rerenderDeals(); });
  sort.addEventListener("change", () => { state.sort = sort.value; rerenderDeals(); });
  reset.addEventListener("click", () => {
    state.q = ""; state.category = ""; state.store = ""; state.band = ""; state.signal = ""; state.sort = "discount";
    rerenderDeals();
  });
}

window.addEventListener("hashchange", route);
route();

// Jumlah deal untuk judul (dipakai tes): diekspos lewat DOM.
document.title = `Deal Finder Black Friday 2026 — ${DEALS.length} deal dicek ${"27 Nov 2026"}`;
