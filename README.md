# Ayam Goreng Bang Awal

Landing page satu halaman dengan React 19, TypeScript, TanStack Start, dan Tailwind CSS 4. Template Lovable menggunakan TanStack, bukan Next.js App Router.

## Menjalankan lokal

Node.js 22+ dan Bun direkomendasikan.

```sh
bun install
bun run dev
```

Buka alamat yang ditampilkan Vite. Perintah tersedia:

- `bun run dev`: pengembangan.
- `bun run build`: menghasilkan build produksi.
- `bun run start` atau `bun run preview`: pratinjau build Vite lokal, bukan server produksi Worker.
- `bun run lint`: ESLint dengan konfigurasi yang sudah disediakan.
- `bun run test -- --maxWorkers=2`: pengujian.

## Fitur

- Lima tombol cabang bertangga dengan pop-up alamat, jam buka, dan tautan WhatsApp.
- Galeri delapan fasilitas bergerak perlahan, loop, jeda saat hover/fokus/sentuhan, dan pop-up foto saat diklik. Gerakan dinonaktifkan bagi pengunjung dengan preferensi reduced motion.
- Dua foto menu 1920 × 1080 px dan foto acara 1080 × 1920 px.
- Form kritik dan saran yang memvalidasi data, menyiapkan pesan, kemudian membuka WhatsApp setelah pengunjung menekan tautan kirim. Pesan tidak disimpan atau dikirim otomatis.
- Logo asli, ikon situs, tautan Instagram/TikTok, dan informasi jam WITA.
- Navigasi mobile, metadata halaman, serta tampilan fleksibel mulai 360 px.

## Mengganti informasi

`src/lib/restaurant.ts` memuat nama cabang, kota, nomor WhatsApp, dan alamat. Isi `address` setiap cabang; alamat sengaja kosong sesuai permintaan pemilik. Nomor memakai format lokal seperti `0813-6715-5000` dan otomatis menjadi format internasional untuk WhatsApp.

`src/components/restaurant-page.tsx` memuat copywriting, media sosial, galeri fasilitas, dan konten halaman. Tidak ada testimoni fiktif; bila ingin menambah testimoni, gunakan ulasan pelanggan nyata dan izin mereka. Jam buka ditampilkan pada halaman dan pop-up; jika berubah, sesuaikan keduanya serta `hoursForDay` dan pengujiannya.

`src/styles.css` memuat seluruh token warna dan tampilan. Putih, kuning keemasan, dan hijau mengikuti brief.

## Mengganti foto dan logo

Foto yang ada merupakan contoh, bukan dokumentasi fasilitas atau menu asli. Foto makanan dan suasana contoh berasal dari Unsplash. Foto menu adalah contoh desain, tanpa harga atau janji ketersediaan menu.

Pointer media ada di `src/assets/*.asset.json`. Pada Lovable, unggah media melalui `lovable-assets create`, lalu gunakan `.url` dari pointer. Di proyek unduhan, Anda juga dapat menyimpan foto asli ke `public/images/` dan mengganti referensi gambar dengan `/images/nama-file.jpg`. Pertahankan ukuran menu 1920 × 1080 dan foto acara 1080 × 1920. Gunakan foto lanskap untuk fasilitas. Pastikan hak penggunaan foto.

Aset pointer URL relatif `/__l5e/assets-v1/` pada proyek editor bergantung pada hosting Lovable. **ZIP penyerahan menyertakan salinan gambar dalam public/images dan pointer yang menunjuk file lokal** agar gambar tetap tampil saat dijalankan di luar Lovable. Untuk foto baru, simpan ke public/images dan ganti URL terkait. Tidak ada rahasia atau environment variable yang dibutuhkan.

Logo: `src/assets/logo.asset.json`. Ikon browser: `public/favicon.png`; ganti keduanya jika logo berubah. Fonts DM Sans dan Manrope dimuat melalui Google Fonts pada root.

## Struktur

```text
src/
  assets/                     Pointer logo dan foto
  components/restaurant-page.tsx
  components/ui/              Kontrol UI
  lib/restaurant.ts           Kontak dan validasi
  lib/restaurant.test.ts      Tes aturan kontak/jam/validasi
  routes/index.tsx            Halaman utama dan metadata
  routes/__root.tsx           Dokumen, fonts, ikon
  styles.css                  Sistem desain
public/                       Ikon dan aset statis
package.json                  Script dan dependency
vite.config.ts                Konfigurasi TanStack/Lovable
```

## Build dan deployment

Hosting yang sudah dikonfigurasi adalah Lovable/Cloudflare Worker. Gunakan Publish di Lovable untuk jalur paling sederhana. Tidak ada backend, login, atau variabel rahasia.

### Vercel

Kode unduhan ini **bukan proyek Next.js**, dan konfigurasi bawaan menargetkan Cloudflare. Untuk Vercel, pindahkan gambar ke `public/images` seperti penjelasan di atas, lalu gunakan adapter/preset Nitro Vercel yang kompatibel dengan versi TanStack Start/Nitro di package.json; ubah target Cloudflare pada konfigurasi Vite/Nitro melalui opsi yang didukung paket konfigurasi. Import repository di Vercel, gunakan `bun install` dan `bun run build`, pilih framework Other/TanStack sesuai dukungan platform. Jangan memakai output Cloudflare sebagai server Vercel. Deployment Vercel belum diuji; konfigurasi bawaan ditujukan Lovable.

## Status pengujian

16 tes lulus: kontak, jam operasional, validasi form, serta pencocokan halaman utama. Pemeriksaan browser lokal berhasil untuk kelima pop-up nomor WhatsApp, pop-up fasilitas/menu, dan form dengan data nyata menuju nomor Manado. Tidak ada gambar gagal atau kesalahan runtime browser yang terdeteksi. Layar 360 px, 768 px, dan desktop diperiksa; tidak ada overflow horizontal pada 360/768 px. Preview melaporkan build OK. Build produksi/deployment Vercel tidak dijalankan secara manual; pengiriman pesan WhatsApp tidak dilakukan otomatis atau diuji sampai mengirim ke penerima.
