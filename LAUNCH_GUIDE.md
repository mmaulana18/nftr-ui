# Panduan Go-Live NFTR UI v1.0 (Khusus Non-Developer)

Website, 65 komponen, 57 ikon, 541 token, dan Rak Katalog `@nftr` + `@nftr-pro` Anda sudah **100% siap di komputer lokal**. Ikuti **3 langkah singkat** berikut untuk menayangkannya ke internet dan mulai menerima pengguna/pembeli:

---

## Langkah 1 — Upload Proyek ke GitHub (Gratis · 3 Menit)
1. Buka [github.com/new](https://github.com/new), buat repositori baru bernama **`nftr-ui`** (pilih **Public** agar orang bisa melihat repo & menginstal `SKILL.md`).
2. Di terminal Antigravity, jalankan perintah yang diberikan GitHub (cukup beri tahu saya URL repo Anda, nanti saya bantu `git push`!):
   ```bash
   git remote add origin git@github.com:<username-anda>/nftr-ui.git
   git push -u origin main
   ```

---

## Langkah 2 — Online-kan Website dengan Domain Gratis (5 Menit)
Pilihan termudah untuk Next.js (nol konfigurasi server, langsung dapat domain gratis `https://<nama-proyek>.vercel.app`):
1. Daftar/login di **[Vercel](https://vercel.com)** menggunakan akun GitHub Anda *(atau pakai **Cloudflare Workers** untuk domain gratis `*.workers.dev`)*.
2. Klik **Add New Project → Import `nftr-ui`**, lalu atur 2 hal ini saja:
   - **Root Directory:** `apps/docs`
   - **Build Command:** `cd ../.. && npm run tokens:build && npm run icons:build && npm run registry:build && npm run docs:build`
3. Klik **Deploy** — dalam ~1 menit website NFTR UI Anda (72 halaman + `/r/*.json`) langsung online di domain gratis `.vercel.app`!
4. *(Opsional nanti saat sudah siap)* Masuk ke **Settings → Domains** untuk menyambungkan custom domain (misal `nftr.ui` atau `nftrui.dev`).

---

## Langkah 3 — Aktifkan Kasir Otomatis `@nftr-pro` (Mode Tester `$1` · 10 Menit)
1. Daftar gratis di **[Polar.sh](https://polar.sh)** atau **[Lemon Squeezy](https://lemonsqueezy.com)** (keduanya mengurus kartu kredit/PayPal, invoice, pajak global, & *Customer Portal* otomatis tanpa biaya bulanan).
2. Buat 2 produk mode **Beta Tester (`$1`)** untuk uji coba transaksi penuh:
   - **NFTR Pro — Individual Tester (`$1`, harga normal `$99`)** (aktifkan *License Keys* + lampirkan file Figma `.fig` sebagai file unduhan digital).
   - **NFTR Pro — Team Tester (`$1`, harga normal `$299`, hingga 10 developer)**.
3. Salin link checkout masing-masing produk, lalu beri tahu saya — saya langsung pasangkan ke tombol `Get Tester Access ($1)` dan `Get Team Tester ($1)` di `apps/docs/src/app/pricing/page.tsx` dan push update-nya!

---

## Checklist Hari Peluncuran (Launch Day)
- [ ] Buka domain live di laptop & HP, uji klik `Light/Dark` dan `Tight/Normal/Relaxed`.
- [ ] Uji 1 kali instalasi komponen di proyek kosong: `npx shadcn@latest add https://<domain-anda>/r/button.json`.
- [ ] Rekam video layar 30–60 detik (Landing Page → toggle `Normal ↔ Relaxed` → `/blocks` 3 layar `PulseGrid` → `/icons`).
- [ ] Bagikan di X/Twitter, LinkedIn, Threads, dan Product Hunt!
