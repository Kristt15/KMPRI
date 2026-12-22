# Handoff Proyek: Website Koperasi Mitra Pangan Respon Indonesia (KMPRI)

## 1. Konteks & Aturan Kerja
- **Profil User:** Mahasiswa Teknik Informatika semester 3.
- **Tech Stack:** HTML, **Vanilla CSS** (`style.css`), Vanilla JavaScript (`app.js` — masih kosong).
- **Aturan Komunikasi:**
  - Jelaskan dengan singkat dan sederhana dalam Bahasa Indonesia.
  - Kerjakan secara **berurutan** sesuai daftar di bawah, jangan melompat-lompat.
  - Sebelum mengubah kode, pastikan mengikuti instruksi user (apakah diminta langsung eksekusi atau diminta saran dulu).
  - Saat troubleshooting, langsung berikan alternatif yang bisa jalan.
  - **Pertahankan** konsistensi desain, tipografi, warna, dan layout dari `index.html` & `style.css` yang sudah ada.

## 2. Design System (Wajib Diikuti di Semua Halaman Baru)
Diambil langsung dari `style.css` & `index.html`:
- **Tema:** Dark Mode Modern (`#1d232a` sebagai background utama).
- **Palet Warna:**
  - Background utama & header: `#1d232a`
  - Background card (`.card`, `.product-card`, `.service-card`): `#262e38`
  - Background footer: `#161b22`
  - Overlay kotak hero (`.hero-content`): `rgba(17, 24, 39, 0.78)`
  - Aksen utama (hover navbar, tombol hero): `#db8230` (oranye)
  - Aksen sekunder (link "Baca selengkapnya" pada card): `#facc15` (kuning)
  - Teks utama: `#ffffff` | Teks deskripsi card: `#cbd5e1` | Teks footer: `#9ca3af`
  - Garis pemisah: `#989899` (header), `#374151` (footer)
  - Kartu logo mitra (`.mitra-item`): background `white`, teks `black`
- **Tipografi:**
  - Font: `Arial, Helvetica, sans-serif`, `line-height: 1.6`
  - `h1` (Hero): `2rem`, `line-height: 1.3`
  - `h2` (Judul Section): `1.75rem`, `text-align: center`
  - `h3` (Judul Card): `1.15rem`
  - Paragraf card: `0.95rem` | Link card: `0.9rem`, `font-weight: 600`
  - Footer text: `0.85rem`–`0.9rem`
- **Layout & Komponen Konsisten:**
  - Margin/padding horizontal utama: **`96px`** (`header`, `#hero`, `#sub-hero`, `#hero-commodities`, `#mitra`, `footer`).
  - Header sticky (`position: sticky; top: 0; z-index: 100;`) dengan logo `Assets/Logos/logocut.png` (`height: 64px`) di kiri dan `<nav>` di kanan.
  - Grid card memakai `.card-grid` (`grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 24px;`), sudut membulat `12px` (`16px` untuk `#hero`), hover `translateY(-4px)`.
  - Footer konsisten di semua halaman (`.footer-column` + `.footer-bottom`).

## 3. Kondisi Kode Saat Ini (`index.html`, `style.css`, `app.js`)
- `index.html` sudah berisi struktur lengkap beranda: `<header>`, `#hero`, `#sub-hero` (2 kartu aktif + 2 di-comment), `#hero-commodities` (3 `product-card` + 2 `service-card`), `#mitra` (2 baris marquee carousel: 12 item `27s` & 11 item `18s`), dan `<footer>`.
- `app.js` masih kosong dan belum di-link di `index.html`.
- **Hal kecil yang perlu dirapikan terlebih dahulu:**
  1. Di `index.html` baris 3: pindahkan `<link rel="stylesheet" href="style.css">` ke dalam `<head>`.
  2. Di `index.html` baris 185–203: tutup `<div class="footer-column">` sebelum `<div class="footer-bottom">`.
  3. Di `style.css` baris 282–294: pindahkan `gap: 32px` pada `.carousel-track` & `.carousel-track-2` menjadi `margin-right: 32px` pada `.mitra-item` agar loop carousel mulus tanpa loncatan (opsional: ubah `.carousel-track-2` ke `@keyframes scroll-right` jika ingin arah berlawanan).
  4. Tambahkan `@media` query agar tampilan responsif di layar HP/tablet.

---

## 4. Urutan Pengerjaan Selanjutnya

### Tahap 1: Rapikan Halaman Utama (`index.html` & `style.css`)
- Perbaiki 3 poin teknis di atas (`<link>` masuk `<head>`, penutup `.footer-column`, `margin-right` carousel).
- Sambungkan semua `href` placeholder (`Mengenal KMPRI`, navbar, card, footer) ke file halaman masing-masing setelah halaman-halaman di bawah dibuat.

### Tahap 2: Halaman "Tentang Kami" (dari tombol Hero `"Mengenal KMPRI"` & menu `"Tentang Kami"`)
Buat halaman terpisah (misal `tentang-kami.html`) dengan header & footer yang sama seperti `index.html`, berisi:
- **Deskripsi KMPRI:**
  > Koperasi Mitra Pangan Respon Indonesia adalah badan usaha koperasi yang bergerak di bidang pengadaan, pengelolaan, dan distribusi komoditas pangan strategis. Berdiri atas semangat gotong royong dan kemandirian ekonomi, kami hadir untuk menjembatani hasil produksi petani, peternak, dan pelaku UMKM lokal dengan kebutuhan pasar ritel, industri, serta program ketahanan pangan nasional.
  > Dengan mengedepankan prinsip "Respon Cepat, Kualitas Terjaga, Harga Berkeadilan dan Peduli", kami membangun ekosistem rantai pasok pangan yang efisien, transparan, dan berkelanjutan guna memastikan ketersediaan pangan bergizi bagi seluruh lapisan masyarakat.
- **Visi & Misi:**
  - **VISI:** Menjadi koperasi pangan terdepan dan terpercaya di Indonesia yang responsif dalam menjaga ketahanan pangan nasional serta menyejahterakan seluruh anggota dan mitra produsen lokal.
  - **MISI:**
    1. **Memperkuat Rantai Pasok.** Membangun sistem distribusi pangan yang cepat, tepat waktu, dan efisien dari hulu ke hilir.
    2. **Memberdayakan Produsen Lokal.** Menyerap hasil panen petani, peternak, dan nelayan lokal dengan skema kemitraan yang adil dan menguntungkan.
    3. **Menjamin Mutu & Keamanan Pangan.** Menerapkan standar kontrol kualitas (quality control) yang ketat agar produk selalu segar, higienis, dan memenuhi standar gizi.
    4. **Mendukung Program Strategis Nasional.** Berperan aktif sebagai mitra penyedia bahan baku pangan untuk program pemerintah, instansi, dan sektor swasta.
    5. **Digitalisasi Tata Kelola.** Mengintegrasikan teknologi pencatatan stok dan logistik untuk transparansi laporan kepada seluruh anggota dan mitra.
- **Core Values:**
  1. **Responsif.** Bergerak cepat dan adaptif dalam memenuhi permintaan pasar serta menangani dinamika pasokan pangan.
  2. **Integritas.** Menjunjung tinggi kejujuran, transparansi, dan akuntabilitas dalam setiap transaksi dan pengelolaan dana anggota.
  3. **Kemitraan.** Mengutamakan kolaborasi yang saling menguntungkan antara anggota, produsen, pemerintah, dan pelanggan.
  4. **Kualitas.** Berkomitmen hanya menyalurkan produk pangan yang layak, aman, dan bermutu tinggi.
- **Bidang Usaha & Layanan Utama:**
  1. **Pengadaan & Perdagangan Bahan Pangan Pokok:** Penyediaan komoditas utama seperti beras, minyak goreng, gula pasir, tepung terigu, telur, daging ayam/sapi, serta aneka bumbu dan sayuran segar.
  2. **Kemitraan Penyedia Dapur & Program Gizi:** Suplai bahan baku pangan segar dan kering secara rutin untuk dapur umum, katering industri, rumah sakit, hingga satuan pelayanan pemenuhan gizi masyarakat.
  3. **Agregasi & Pemasaran Produk UMKM Anggota:** Menampung, mengemas ulang (repackaging), dan memasarkan produk pangan olahan hasil karya anggota koperasi agar mampu bersaing di pasar modern.
  4. **Pergudangan & Logistik Pangan:** Layanan penyimpanan stok pangan yang terstandar serta armada pengiriman untuk menjamin ketepatan waktu distribusi.
- **Keunggulan:**
  1. **Jaringan Produsen Luas.** Terhubung langsung dengan kelompok tani, peternak, dan pemasok tangan pertama sehingga harga lebih kompetitif.
  2. **Sistem Pasokan Berkelanjutan.** Manajemen stok yang terukur mampu menjamin ketersediaan barang dalam skala besar maupun harian.
  3. **Standar Higienitas & Legalitas.** Seluruh proses penanganan produk memperhatikan aspek kebersihan dan kepatuhan terhadap regulasi pangan yang berlaku.
  4. **Fleksibilitas Skema Kerja Sama.** Melayani kontrak pengadaan jangka panjang, sistem konsinyasi, maupun pemesanan sesuai kebutuhan (on-demand).
- **Dewan Pendiri:** Dummy dulu, tampilkan **17 pendiri**.

### Tahap 3: Halaman Sub-Hero (2 Halaman)
1. **Halaman Jaringan Kemitraan** (dari card `"Jaringan Kemitraan"` / menu `"Mitra"`):
   - Menjelaskan siapa saja mitra KMPRI beserta brief singkat tentang para mitra.
   - Di akhir halaman, beri bagian ajakan/persuasif untuk bermitra dengan KMPRI.
2. **Halaman Jangkauan** (dari card `"Jangkauan"`):
   - Tambahkan **peta interaktif** (misal Leaflet.js atau peta interaktif berbasis JS/SVG) jika memungkinkan.
   - Highlight **6 lokasi (1 Kantor Pusat + 5 Gudang Operasional)**:
     - **Kantor Pusat:** Jl. Wisma Pagesangan 207, Kel. Pagesangan, Kec. Jambangan, Surabaya
     - **Gudang Operasional I:** Jl. Tembok Dukuh 132, Bubutan, Kota Surabaya
     - **Gudang Operasional II:** Jl. Batang Tabik Nagari Sungai Kamuyang, Kec. Luak, Kab. Lima Puluh Kota, Sumatera Barat
     - **Gudang Operasional III:** Bali
     - **Gudang Operasional IV:** NTB
     - **Gudang Operasional V:** Kalimantan Selatan
   - *Catatan:* Foto gudang menyusul, gunakan gambar/placeholder dummy dulu.

### Tahap 4: Halaman Produk (1 Halaman Gabungan untuk ke-3 Kategori Produk)
- Ketiga kartu produk (`Protein`, `Sayuran`, `Buah-Buahan`) saat diklik `"Baca selengkapnya"` menuju **1 halaman yang sama** (misal `produk.html`, bisa langsung lompat ke `#protein`, `#sayuran`, `#buah` via anchor).
- Beri brief singkat saja (tidak perlu terlalu rinci) dengan daftar komoditas:
  1. **Protein:** telur, daging sapi, daging ayam, susu, ikan, tempe, tahu.
  2. **Sayuran:** timun, tomat, sawi putih, bunga kol, kacang panjang, cabai hijau, cabai merah, cabai rawit hijau, kol, kubis, wortel, jagung pipil.
  3. **Buah-Buahan:** apel, jeruk, pisang, mangga, anggur, semangka, melon, pepaya, nanas, stroberi, alpukat.

### Tahap 5: Halaman Layanan (Layanan Teknis & Layanan Logistik)
Bisa dibuat 1 halaman gabungan (`layanan.html` dengan `#teknis` & `#logistik`) atau 2 halaman terpisah sesuai kebutuhan navigasi:
1. **Layanan Teknis:**
   - Cakupan: Perbaikan Cepat, Perawatan Berkala, Pengecekan & Inspeksi Dapur, Penanganan Kelistrikan (juga mencakup Perbaikan Alat, Kelistrikan, Inspeksi Dapur, Perawatan Berkala).
   - **Alur Layanan Servis Teknikal:** Laporan Masalah → Pengecekan di Lokasi → Perbaikan → Pencegahan Lanjutan.
2. **Layanan Logistik:**
   - Cakupan: Sarana Transportasi Pengiriman, Penjadwalan & Rute Terencana, Bantuan Saat Kendala di Jalan, Pengiriman Tetap Sampai (Armada Pengiriman, Pemuatan & Jadwal, Bantuan Darurat, Tiba di Dapur).
   - **Skema Jika Terjadi Kecelakaan:** Laporan Pengemudi → Penilaian di Lokasi → Solusi Alternatif → Bahan Baku Tiba.

### Tahap 6: JavaScript (`app.js`) & Finalisasi
- Hubungkan `app.js` ke halaman HTML.
- Implementasikan animasi teks berganti pada `#rotating-text` di Hero (`Program Makan Bergizi Gratis`, dst.).
- Pastikan seluruh link navbar, tombol hero, card, dan footer terhubung dengan benar serta responsif di desktop & mobile.