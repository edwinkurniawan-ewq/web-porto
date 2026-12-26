# AGENTS.md — Editorial & Interactive Bento Portfolio (Edwin Kurniawan)

> Project: website portofolio pribadi Edwin Kurniawan (Editorial & Interactive Bento Portfolio, gaya @yashiro-nyx). Pengunjung bisa membaca studi kasus, membuka repositori GitHub, dan mengunjungi situs live bila tersedia.
> Tech Stack: Next.js (App Router, fullstack API di Next.js bila diperlukan), TypeScript, Tailwind CSS v4, Vercel.
> Note: `CLAUDE.md` imports this file (`@AGENTS.md`) as the single source of truth.

## 1. Build, Test & Run Commands
- **Frontend / Node Install**: `npm install` (atau `pnpm install` jika memakai `pnpm-lock.yaml`).
- **Dev Server**: `npm run dev`
- **Build & Typecheck**: `npx tsc --noEmit && npm run build`
- **Test & Lint**: `npm test && npm run lint`

## 2. Code Conventions & Architecture
- Pisahkan tanggung jawab antar layer (handler/route, business logic/service, dan data access/repository) agar mudah diuji.
- Validasi semua input pengguna di API boundary (server-side) dan kembalikan pesan error yang jelas tanpa membocorkan stack trace internal.
- Gunakan penamaan file, tipe, dan variabel yang konsisten dengan struktur folder yang sudah ada di repository.
- Tulis kode ringkas, modular, dan hindari duplikasi logika (ekstrak helper jika pola berulang).
- Di Next.js App Router, utamakan Server Components secara default dan gunakan `'use client'` hanya untuk komponen interaktif.
- Sumber konten proyek utama ada di `src/data/projects.ts` (4 proyek utama dengan `thumbnailUrl` dan `isMobileScreenshot?: boolean`); `liveUrl?: string` opsional hanya untuk proyek web yang sudah deploy, tanpa simulasi demo HTML lokal.

## 3. Aturan "Jangan Lakukan X" (Guardrails)
- **Jangan kerjakan fitur di luar scope**: Selalu cek bagian *Batasan Scope* dan *Non-Goals* di `docs/PRD.md` sebelum menambah modul baru.
- **Jangan ubah tech stack atau arsitektur** yang sudah dikunci di `docs/architecture.md` tanpa persetujuan eksplisit.
- **Jangan hardcode secret, API key, atau credential** di source code; selalu gunakan environment variable.
- **Jangan berhenti menunggu persetujuan per fitur**: kerjakan semua fitur di `docs/PRD.md` berurutan sampai aplikasi jalan. Tanya user hanya kalau ada keputusan yang tidak tertulis di dokumen.
- **Jangan lanjut ke fitur berikutnya sebelum build/test lulus** untuk fitur yang baru selesai.
- **Jangan lewati validasi atau hapus test** hanya agar build terlihat hijau.
- **Jangan baca semua dokumen sekaligus**: Muat file di `docs/` dan `SKILL.md` secara *on-demand* hanya saat dibutuhkan task aktif.

## 4. Project Knowledge Index (LOAD ON-DEMAND)
Do NOT read all files at once. Read specific documents only when needed for the active task:
- **Product Requirements, Scope & Non-Goals**: Read `docs/PRD.md` when planning features, checking user flows, or verifying what is in-scope vs non-goals.
- **User Flow**: Read `docs/feature-map.md` when building screens, navigation, and user-facing logic.
- **Architecture Guidelines**: Read `docs/architecture.md` before writing code to follow stack decisions and specifications.
- **Design System**: Read `docs/design.md` before building or styling any UI: colors, fonts, spacing, and component rules come only from its tokens.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
