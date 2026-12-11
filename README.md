# Billing Manage: Verifikasi Aplikasi Android

Repository ini dipakai untuk membuktikan bahwa aplikasi Android **Judul Applikasi anda** memang milik pemilik domain `nama domain anda`. Dengan begitu aplikasi tampil penuh tanpa kolom alamat browser.

Aplikasi web: <domain anda>

## Isi repository
| File | Fungsi |
|---|---|
| `.well-known/assetlinks.json` | Menghubungkan domain dengan aplikasi Android |
| `.nojekyll` | Agar folder `.well-known` ikut ditayangkan |
| `README.md` | Panduan ini |

**Jangan hapus atau ganti nama** file dan repository ini. Jika hilang, kolom alamat akan muncul lagi di aplikasi.

## Cara mengecek
Buka <domain anda/.well-known/assetlinks.json>. Yang tampil harus teks JSON, bukan halaman 404.

## Kapan perlu diubah
- Package ID aplikasi berubah.
- Signing key diganti.
- Aplikasi diterbitkan di Play Store: tambahkan sidik jari SHA-256 dari Play Console.

A. Konfigurasi (repository anda)
Pastikan ada README.md, .nojekyll, dan .well-known/assetlinks.json.
Isi assetlinks.json disalin utuh dari zip PWABuilder. 
Buka Settings → Pages: Deploy from a branch, main, / (root).
Tunggu centang hijau di tab Actions.

## Keamanan
Repository ini bersifat publik. **Jangan pernah mengunggah:**
- `signing.keystore` dan `signing-key-info.txt`
- password, token router, atau service key database
- file backup database atau data pelanggan
