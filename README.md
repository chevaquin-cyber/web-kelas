# Web Portal Kelas (`XII MIPA 1`)

Aplikasi web portal kelas siap pakai dengan tampilan bersih, responsif desktop & mobile, serta penyimpanan otomatis di browser (`localStorage`).

## Fitur Lengkap
- **Banner Desktop Custom**: Upload gambar dari perangkat, tempel URL gambar, ubah judul kelas, motto, pengumuman, wali kelas, dan posisi fokus banner.
- **Absen Kehadiran & My Spiritual Journal (MSJ)**:
  - Kategori kehadiran beragam (`Hadir`, `Telat`, `Sakit`, `Izin`, `Dispen`, `Alpa`) dan bisa ditambah kategori custom.
  - Tab **MSJ** khusus dengan checklist harian (*Sholat/Doa*, *Tilawah/Renungan*, *Dhuha/Pagi*, *Kebaikan*, *Jurnal Refleksi*) + status otomatis/manual.
  - Tab **Rekap Total** + **Ekspor CSV**.
- **List PR & Tugas**: Prioritas, deadline, filter aktif/selesai, dan checklist pribadi untuk masing-masing siswa.
- **Jadwal Mapel**: Senin–Jumat (opsional Sabtu), otomatis menyorot hari ini.
- **Dana Pengumpulan Khusus (Bukan Kas Rutin)**:
  - Setiap program dana bisa dibuat custom (mis. *Jaket Angkatan*, *Buka Bersama*, *Kado Wali Kelas*, *Study Tour*).
  - Mencatat **pemasukan**, **pengeluaran**, **untuk apa**, pihak/metode, progress bar target, dan daftar partisipasi siswa.
- **Jadwal Piket Rutin**:
  - Edit anggota & tugas per hari.
  - Tombol **Rotasi 1 Hari** untuk menggilir piket rutin.
  - Catat siapa saja yang **tidak piket**, lengkap dengan **alasan** dan penggantinya.
- **Memory Kelas**: Galeri foto kenangan dengan filter album, Lightbox besar (navigasi panah keyboard), upload foto dari perangkat, atau tempel URL.
- **Hak Akses (Mode Lihat vs Editor)**:
  - Default: **Siswa (Lihat Saja)** — tombol edit terkunci.
  - **Pengurus Kelas**: PIN demo `2026`
  - **Wali Kelas (Admin Penuh)**: PIN demo `1234` (bisa ganti PIN, kelola siswa, dan hapus kategori).

## Cara Hosting Gratis dalam 1 Menit

Karena seluruh aplikasi bersifat statis (`HTML + CSS + JS + assets/`), kamu bisa langsung meng-hosting-nya tanpa server:

### 1. Netlify Drop (Paling Cepat)
1. Buka https://app.netlify.com/drop
2. Seret (drag & drop) folder `web-kelas` ini ke halaman tersebut.
3. Selesai! Kamu langsung mendapat tautan publik `https://...netlify.app`.

### 2. GitHub Pages
1. Upload isi folder `web-kelas` ke repository GitHub baru.
2. Masuk ke **Settings → Pages → Build and deployment**.
3. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.

### 3. Vercel
1. Jalankan `npx vercel` dari dalam folder `web-kelas`, atau impor repository GitHub ke https://vercel.com.

> **Catatan keamanan & sinkronisasi:** Data pada versi statis ini tersimpan di `localStorage` masing-masing browser dan login PIN berjalan di sisi klien (cocok untuk demo, papan informasi lokal, atau export/import file backup JSON). Jika ingin semua HP siswa tersinkronisasi real-time lintas perangkat, sambungkan backend seperti **Supabase** atau **Firebase**.
