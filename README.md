# Deal Finder Black Friday 2026

[![Black Friday Deal Finder](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01)
[![Rank](https://make.fun/badge/black-friday-deal-finder-01/wessmari97/black-friday-deals-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard)
[![Reward](https://make.fun/badge/black-friday-deal-finder-01/wessmari97/black-friday-deals-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01)

Pencari deal Black Friday & Cyber Monday 2026 — 30 deal nyata yang dicek sendiri harganya pada 27 November 2026, dari Amazon, Samsung Indonesia, Tokopedia, Best Buy, dan Walmart. Setiap deal dinilai **Deal Asli** (diskon ≥20% dari harga biasa yang terverifikasi) atau **Cek Dulu** (diskon kecil / harga biasa meragukan).

> Dibuat untuk [make.fun](https://make.fun/r/jrnh2cfm) — bounty **Build the best real Black Friday deal finder**.

## Cara menjalankan

```sh
node serve.ts
# buka http://localhost:8080
```

Situs statis murni: tanpa build step, tanpa pustaka eksternal, tanpa request jaringan. Semua tautan toko adalah `<a href>` biasa.

## Isi situs

- **Beranda** — deal pilihan, diskon terbesar, kategori.
- **Semua Deal** — cari, filter (kategori, toko, rentang diskon, sinyal), urutkan (diskon, harga, hemat).
- **Detail deal** — rincian harga, penjelasan sinyal, tautan toko.
- **Kategori & Toko** — jelajahi deal per kategori dan per toko.
- **Cara Kerja** — bagaimana deal ditemukan dan dicek, arti sinyal, tanggal pengecekan.

## Sinyal Deal Asli vs Cek Dulu

- **Deal Asli** — diskon 20% atau lebih dari harga biasa yang terverifikasi.
- **Cek Dulu** — diskon di bawah 20%, atau harga biasanya sudah mendekati harga pasaran. Masih boleh dibeli, tapi bandingkan dulu dengan toko lain.

Semua harga dicek pada 27 November 2026 dan bisa berubah sewaktu-waktu.

## Pengujian

Dites dengan Playwright (headless Chromium): semua kontrol diklik — pencarian, setiap filter, setiap pengurutan, tampilan detail, semua tautan nav — tanpa galat JavaScript.
