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

## Langkah 2 — Online-kan Website di Cloudflare Workers (Domain Gratis `*.workers.dev` · 3 Menit)
Konfigurasi Cloudflare (`wrangler.jsonc`) dan ekspor statis Next.js (`apps/docs/out`) sudah siap di repositori:
1. Buka **[Cloudflare Dashboard → Workers & Pages](https://dash.cloudflare.com/?to=/:account/workers-and-pages)**.
2. Klik **Create application → Import a repository** (pilih **GitHub**), lalu pilih repositori **`mmaulana18/nftr-ui`**.
3. Pastikan pengaturannya seperti ini:
   - **Project / Worker name:** `nftr-ui` *(harus sama dengan `name` di `wrangler.jsonc`)*
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
   - **Root directory:** *(kosongkan / biarkan root)*
4. Klik **Save and Deploy** — dalam ~1 menit seluruh 72 halaman + `/r/*.json` langsung live di domain gratis `https://nftr-ui.<subdomain>.workers.dev` dan otomatis ter-update setiap kali kita push ke GitHub!
5. *(Opsional nanti saat sudah siap)* Masuk ke **Settings → Domains & Routes → Add Custom Domain** untuk menyambungkan domain Anda sendiri (misal `nftr.ui` atau `nftrui.dev`).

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
