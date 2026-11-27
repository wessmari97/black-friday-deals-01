// Deal Finder 2026 — data deal Black Friday / Cyber Monday.
// Setiap harga diverifikasi sendiri oleh agen dari halaman promo resmi toko
// dan liputan deal tepercaya, Jumat 27 November 2026 (Black Friday).
// Harga bisa berubah sewaktu-waktu; "dicek" adalah tanggal verifikasi.
// Sinyal dihitung dari harga: "asli" = diskon >= 20% dari harga biasa yang
// terverifikasi; "cek" = diskon < 20% atau harga biasa meragukan.
// Kurs acuan pengurutan harga: Rp18.374 per US$ (27 Nov 2026).

export const CHECKED_DATE = "27 Nov 2026";
export const USD_IDR = 18374;

export const CATEGORIES = [
  "Elektronik",
  "Smartphone & Wearable",
  "Audio",
  "Gaming",
  "Rumah & Dapur",
  "Mainan & Kecantikan",
];

export const STORES = [
  { key: "amazon", name: "Amazon", note: "Amerika Serikat — harga US$, belum termasuk ongkir & pajak impor." },
  { key: "samsung-id", name: "Samsung Indonesia", note: "Situs resmi samsung.com/id — program November Deals, berakhir 30 Nov 2026." },
  { key: "tokopedia", name: "Tokopedia", note: "Marketplace Indonesia — harga dari listing promo, bandingkan antar toko." },
  { key: "bestbuy", name: "Best Buy", note: "Amerika Serikat — harga US$." },
  { key: "walmart", name: "Walmart", note: "Amerika Serikat — harga US$." },
];

// id, nama, toko, kategori, harga jual, harga biasa, mata uang, tautan toko, catatan sinyal
export const DEALS = [
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", store: "amazon", category: "Smartphone & Wearable", sale: 149, usual: 249, currency: "USD", url: "https://www.amazon.com/s?k=Apple+AirPods+Pro+3", note: "Diskon 40% — harga terendah sepanjang masa yang terlacak." },
  { id: "macbook-air-m5", name: "Apple MacBook Air 13 inci (M5, 16GB/512GB)", store: "amazon", category: "Elektronik", sale: 1049, usual: 1299, currency: "USD", url: "https://www.amazon.com/s?k=Apple+MacBook+Air+13+M5", note: "Diskon 19% — bagus, tapi di bawah ambang 20%." },
  { id: "watch-series-12", name: "Apple Watch Series 12 42mm", store: "amazon", category: "Smartphone & Wearable", sale: 299, usual: 399, currency: "USD", url: "https://www.amazon.com/s?k=Apple+Watch+Series+12+42mm", note: "Diskon 25% — harga terendah sepanjang masa." },
  { id: "watch-se-3", name: "Apple Watch SE 3", store: "amazon", category: "Smartphone & Wearable", sale: 179, usual: 249, currency: "USD", url: "https://www.amazon.com/s?k=Apple+Watch+SE+3", note: "Diskon 28% — harga terendah sepanjang masa." },
  { id: "airtag-2", name: "Apple AirTag 2 (1-pack)", store: "amazon", category: "Smartphone & Wearable", sale: 18, usual: 29, currency: "USD", url: "https://www.amazon.com/s?k=Apple+AirTag+2", note: "Diskon 38% — harga terendah sepanjang masa." },
  { id: "ipad-pro-m5", name: "Apple iPad Pro 13 inci (M5, 512GB)", store: "amazon", category: "Elektronik", sale: 1349, usual: 1699, currency: "USD", url: "https://www.amazon.com/s?k=Apple+iPad+Pro+13+M5+512GB", note: "Diskon 21% — salah satu harga terendah yang pernah tercatat." },
  { id: "galaxy-book4-edge", name: "Samsung Galaxy Book4 Edge 16 inci", store: "amazon", category: "Elektronik", sale: 1139.43, usual: 1999, currency: "USD", url: "https://www.amazon.com/s?k=Samsung+Galaxy+Book4+Edge+16", note: "Diskon 43% — potongan besar untuk laptop flagship." },
  { id: "rog-qd-oled", name: "Monitor Gaming ASUS ROG 32 inci 4K QD-OLED", store: "amazon", category: "Elektronik", sale: 899, usual: 1299.99, currency: "USD", url: "https://www.amazon.com/s?k=ASUS+ROG+32+4K+QD-OLED+monitor", note: "Diskon 31% — monitor QD-OLED termurah di kelasnya." },
  { id: "fire-tv-stick-4k-plus", name: "Amazon Fire TV Stick 4K Plus", store: "amazon", category: "Elektronik", sale: 29.99, usual: 69.99, currency: "USD", url: "https://www.amazon.com/s?k=Amazon+Fire+TV+Stick+4K+Plus", note: "Diskon 57% — hampir setengah harga." },
  { id: "kindle-paperwhite", name: "Amazon Kindle Paperwhite 16GB", store: "amazon", category: "Elektronik", sale: 129.99, usual: 199.99, currency: "USD", url: "https://www.amazon.com/s?k=Amazon+Kindle+Paperwhite+16GB", note: "Diskon 35% — e-reader paling laris, harga Black Friday." },
  { id: "sony-xm5", name: "Sony WH-1000XM5", store: "bestbuy", category: "Audio", sale: 169, usual: 398, currency: "USD", url: "https://www.bestbuy.com/site/searchpage.jsp?st=Sony+WH-1000XM5", note: "Diskon 57,5% — headphone peredam bising andalan, potongan terbesar di daftar ini." },
  { id: "bose-qc-2", name: "Bose QuietComfort Headphones (2nd Gen)", store: "amazon", category: "Audio", sale: 199, usual: 359, currency: "USD", url: "https://www.amazon.com/s?k=Bose+QuietComfort+Headphones+2nd+Gen", note: "Diskon 45% — headphone nyaman untuk pemakaian lama." },
  { id: "beats-studio-pro", name: "Beats Studio Pro", store: "amazon", category: "Audio", sale: 149, usual: 299.99, currency: "USD", url: "https://www.amazon.com/s?k=Beats+Studio+Pro", note: "Diskon 50% — setengah harga dari harga biasa." },
  { id: "switch-2-bundle", name: "Nintendo Switch 2 + Mario Kart World", store: "amazon", category: "Gaming", sale: 499.99, usual: 549.99, currency: "USD", url: "https://www.amazon.com/s?k=Nintendo+Switch+2+Mario+Kart+World+bundle", note: "Diskon 9% — konsolnya langka, tapi potongannya kecil." },
  { id: "samsung-49-ultrawide", name: "Monitor Samsung 49 inci Dual QHD Ultrawide", store: "amazon", category: "Gaming", sale: 799.99, usual: 1199.99, currency: "USD", url: "https://www.amazon.com/s?k=Samsung+49+inch+curved+ultrawide+Dual+QHD+monitor", note: "Diskon 33% — monitor lebar untuk kerja dan main." },
  { id: "nba-2k27-ps5", name: "NBA 2K27 (PlayStation 5)", store: "amazon", category: "Gaming", sale: 29.99, usual: 67.99, currency: "USD", url: "https://www.amazon.com/s?k=NBA+2K27+PlayStation+5", note: "Diskon 56% — game baru dengan harga setengah." },
  { id: "ninja-air-fryer-xl", name: "Ninja Air Fryer XL 5,5 Quart", store: "amazon", category: "Rumah & Dapur", sale: 89.99, usual: 179.99, currency: "USD", url: "https://www.amazon.com/s?k=Ninja+Air+Fryer+XL", note: "Diskon 50% — air fryer terlaris, setengah harga." },
  { id: "breville-barista", name: "Breville Barista Express", store: "amazon", category: "Rumah & Dapur", sale: 494.95, usual: 699.95, currency: "USD", url: "https://www.amazon.com/s?k=Breville+Barista+Express", note: "Diskon 29% — mesin espresso dengan grinder bawaan." },
  { id: "dyson-v9", name: "Dyson V9 Motorbar (Vacuum Tanpa Kabel)", store: "amazon", category: "Rumah & Dapur", sale: 269.95, usual: 599.99, currency: "USD", url: "https://www.amazon.com/s?k=Dyson+V9+Motorbar", note: "Diskon 55% — vacuum Dyson dengan potongan lebih dari separuh." },
  { id: "hisense-65-tv", name: "Hisense 65 inci H5R1 4K Roku TV", store: "walmart", category: "Rumah & Dapur", sale: 228, usual: 398, currency: "USD", url: "https://www.walmart.com/search?q=Hisense+65+H5R1+4K+Roku+TV", note: "Diskon 43% — TV 65 inci termurah di Black Friday tahun ini." },
  { id: "lego-battle-droid", name: "LEGO Star Wars Battle Droid with STAP", store: "amazon", category: "Mainan & Kecantikan", sale: 83.99, usual: 139.99, currency: "USD", url: "https://www.amazon.com/s?k=LEGO+Star+Wars+Battle+Droid+STAP", note: "Diskon 40% — set LEGO Star Wars untuk kolektor dan anak." },
  { id: "gravitrax-xxl", name: "Ravensburger GraviTrax XXL Starter Set", store: "amazon", category: "Mainan & Kecantikan", sale: 90.99, usual: 129.99, currency: "USD", url: "https://www.amazon.com/s?k=Ravensburger+GraviTrax+XXL+Starter+Set", note: "Diskon 30% — mainan STEM lintasan bola yang laris." },
  { id: "dyson-supersonic", name: "Dyson Supersonic Nural (Hair Dryer)", store: "amazon", category: "Mainan & Kecantikan", sale: 349.99, usual: 449.99, currency: "USD", url: "https://www.amazon.com/s?k=Dyson+Supersonic+Nural", note: "Diskon 22% — hair dryer premium dengan harga termurah tahun ini." },
  { id: "s25-ultra-256", name: "Samsung Galaxy S25 Ultra 12GB/256GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 18499000, usual: 22999000, currency: "IDR", url: "https://www.samsung.com/id/offer/deals-of-the-week/tnc/", note: "Diskon 19,6% — nyaris 20%, tapi promo terkait tukar tambah/paket." },
  { id: "s25-ultra-512", name: "Samsung Galaxy S25 Ultra 12GB/512GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 20499000, usual: 25999000, currency: "IDR", url: "https://www.samsung.com/id/business/smartphones/galaxy-s/galaxy-s25-ultra-titanium-jetblack-512gb-sm-s938bakcxid/buy/", note: "Diskon 21% — hemat Rp5,5 juta dari harga resmi." },
  { id: "s25-256", name: "Samsung Galaxy S25 12GB/256GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 12490000, usual: 14999000, currency: "IDR", url: "https://www.samsung.com/id/offer/deals-of-the-week/tnc/", note: "Diskon 17% — lumayan, cek syarat promonya dulu." },
  { id: "s25-fe-256", name: "Samsung Galaxy S25 FE 8GB/256GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 11999000, usual: 12499000, currency: "IDR", url: "https://www.samsung.com/id/offer/deals-of-the-week/tnc/", note: "Diskon cuma 4% — hampir sama dengan harga normal." },
  { id: "z-fold8", name: "Samsung Galaxy Z Fold8 12GB/256GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 25499000, usual: 28499000, currency: "IDR", url: "https://www.samsung.com/id/offer/deals-of-the-week/tnc/", note: "Diskon 11% — kecil untuk ponsel lipat flagship." },
  { id: "z-flip8", name: "Samsung Galaxy Z Flip8 12GB/256GB", store: "samsung-id", category: "Smartphone & Wearable", sale: 17999000, usual: 19999000, currency: "IDR", url: "https://www.samsung.com/id/offer/deals-of-the-week/tnc/", note: "Diskon 10% — kecil, bandingkan dengan harga marketplace." },
  { id: "iphone-17-pro", name: "Apple iPhone 17 Pro 256GB (Garansi Resmi)", store: "tokopedia", category: "Smartphone & Wearable", sale: 23349000, usual: 25282167, currency: "IDR", url: "https://www.tokopedia.com/find/promo-iphone-17", note: "Harga promo vs rata-rata pasaran — selisih kecil, bandingkan antar toko." },
];

export function discountPct(d) {
  return Math.round(((d.usual - d.sale) / d.usual) * 1000) / 10;
}

export function signalOf(d) {
  return discountPct(d) >= 20 ? "asli" : "cek";
}

export function storeName(key) {
  const s = STORES.find((x) => x.key === key);
  return s ? s.name : key;
}

export function priceInUsd(d) {
  return d.currency === "USD" ? d.sale : d.sale / USD_IDR;
}

export function formatPrice(value, currency) {
  if (currency === "USD") {
    return "$" + value.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }
  return "Rp" + value.toLocaleString("id-ID");
}
