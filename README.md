# SD Alfa Centauri: website

Next.js (App Router) + Tailwind CSS v4. Siap di-deploy ke Vercel (framework terdeteksi otomatis).

## Menjalankan

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # cek build produksi
npm run lint
```

## Struktur

- `src/lib/site.ts`: kontak, WhatsApp, tautan, brosur. `src/content/id.ts` + `en.ts`: semua teks per bahasa (`/` dan `/en`, bentuknya harus sama). **Ganti di sini.**
- `src/components/`: komponen per section (`Navbar`, `Hero` + `hero/HeroScene` (langit kanvas + roket), `About`, `Angka`, `Program`, `Inklusi` (LSSC), `Guru`, `Prestasi`, `Testimoni`, ...).
- `src/app/globals.css`: tema "space" (kosmos nila, biru logo, emas bintang, warna ranah Taqwa/Cerdas/Kreatif), font (Rubik Black untuk judul, pengganti Funtastic + Poppins untuk teks), animasi orbit dan aksen space (`space/Art.tsx`). Semua animasi berhenti saat `prefers-reduced-motion`.
- `public/images/`: logo dan foto asli sekolah. Foto stock sementara (Unsplash, hotlink) diatur di `stock` dalam `site.ts`; ganti dengan foto asli lewat prop `src` pada `Photo`.

## Data placeholder yang perlu diganti

Daftar lengkap yang harus diverifikasi ada di [`DATA-CHECKLIST.md`](./DATA-CHECKLIST.md).

- Tanggal penutupan SPMB dan gelombang: `spmb` di `src/lib/site.ts`
- URL Portal Orang Tua / Portal Guru: `portals` di `src/lib/site.ts`
- Tombol ID/EN baru berupa tampilan, terjemahan belum dipasang
