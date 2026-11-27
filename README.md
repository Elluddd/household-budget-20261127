[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Elluddd/household-budget-20261127/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Elluddd/household-budget-20261127/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

# DompetKeluarga — Budget Rumah Tangga

Situs budget rumah tangga yang berjalan sepenuhnya offline dari file statis:
atur pemasukan dan pengeluaran, anggaran per kategori, tujuan tabungan, dan
laporan bulanan — semua angka dihitung langsung dari data Anda.

Buka `app/index.html` di browser (atau jalankan server statis apa pun dari
folder `app/`). Tidak ada request network, tidak ada akun, tidak ada server.

## Fitur

- **Dashboard** — pemasukan vs pengeluaran bulan berjalan, sisa budget,
  grafik donut pengeluaran per kategori, tren 6 bulan, dan transaksi terakhir.
- **Transaksi** — tambah, ubah, dan hapus pemasukan/pengeluaran; cari dan
  filter berdasarkan tipe dan kategori.
- **Anggaran** — batas belanja per kategori dengan progress bar dan peringatan
  saat pemakaian mencapai 80% atau melebihi batas.
- **Tujuan Tabungan** — target menabung (dana darurat, liburan, pendidikan)
  dengan progress dan tombol tambah dana.
- **Laporan** — perbandingan pemasukan, pengeluaran, sisa, dan tingkat
  tabungan antar bulan, plus rincian per kategori tiap bulan.
- **Data milik Anda** — tersimpan di `localStorage` browser dan tetap ada
  setelah refresh; ekspor/impor JSON, muat ulang data contoh, atau hapus
  semua data kapan pun.

Data yang tampil pertama kali adalah **data contoh** keluarga yang realistis
(gaji, belanja pasar, SPP, listrik, cicilan motor, dll.) — semuanya bisa
diubah atau dihapus di halaman Transaksi.

## Menjalankan

```sh
# cara 1: buka langsung
open app/index.html

# cara 2: server statis
python3 -m http.server --directory app 8080
```

## Struktur

- `app/index.html` — halaman utama (5 halaman lewat hash routing)
- `app/style.css` — seluruh gaya, tanpa framework
- `app/app.js` — seluruh logika: data, perhitungan, grafik SVG, localStorage
- `main.ts` — menyalin `app/` + `screenshots/` ke output dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka dossier resmi make.fun (tidak diubah)
- `screenshots/` — tangkapan layar asli dari situs yang berjalan

## Lisensi

MIT — lihat `LICENSE`.
