# VerbaDOC

**Aturan Penulisan Dokumen — humanisasi dan penyuntingan dokumen agar jelas, akurat, dan tetap terdengar seperti penulis aslinya.**

VerbaDOC adalah skill penulisan dokumen global untuk AI agent dan coding assistant. Skill ini berlaku untuk semua jenis dokumen: skripsi, tesis, proposal, makalah, laporan, laporan akhir, kajian, dokumen resmi, dan tulisan profesional lain. Isi skill berada di satu file kanonis, `SKILL.md`, dengan pendalaman teknis di folder `references/`.

> **Catatan:** Hasil revisi VerbaDOC adalah perbaikan kejelasan, struktur, dan ketepatan bahasa. VerbaDOC bukan alat untuk mengakali detektor AI, dan skor detektor apa pun tidak pernah diperlakukan sebagai bukti kepengarangan.

## ✨ Fitur

* ✍️ **Humanize Formal** — teks akademik yang terlalu generik dibuat lebih natural di dalam register formal yang sama
* 🔊 **Author Voice Preservation** — suara dan kebiasaan penulis asli dipertahankan, bukan diganti gaya generik AI
* 🔁 **Deteksi Repetisi Semantik** — pengulangan makna dan argumen terdeteksi, bukan hanya pengulangan kata
* 🧭 **Audit Logika** — klaim, bukti, hubungan sebab-akibat, dan kesimpulan diperiksa satu per satu
* 📏 **Kalimat Efektif** — kelugasan, ketepatan, kejelasan, kehematan, keutuhan, dan kesejajaran
* 🧩 **Adaptive Editing** — level revisi dipilih paling rendah yang cukup, dari Level 0 (pertahankan teks) sampai Level 3 (struktural)
* 🔒 **Anti-Fabricasi** — fakta, angka, sitasi, dan istilah tidak pernah dikarang atau diubah diam diam
* 🧑‍🏫 **Sudut Penilai** — hasil akhir dinilai dari sudut pandang dosen atau penilai dokumen

## 🚀 Instalasi

### Cara cepat: npx dari GitHub

```bash
npx -y github:frzz969/VerbaDOC verbadoc
```

Perintah di atas menjalankan installer VerbaDOC langsung dari repository ini, tanpa perlu publish ke npm registry. Installer menyalin skill ke folder skill platform yang dipilih. Platform bawaan: `opencode`, `claude`, `gemini`, `codex`.

```bash
# semua platform
npx -y github:frzz969/VerbaDOC verbadoc

# satu platform saja
npx -y github:frzz969/VerbaDOC verbadoc --platform opencode

# lihat dulu tanpa menulis apa pun
npx -y github:frzz969/VerbaDOC verbadoc --dry-run

# salin ke folder tujuan pilihan sendiri
npx -y github:frzz969/VerbaDOC verbadoc --dest ./skills/VerbaDOC
```

### Cara jalan pintas: skills CLI

```bash
npx skills add frzz969/VerbaDOC
```

### Cara manual: clone repository

```bash
git clone https://github.com/frzz969/VerbaDOC.git
```

Lalu salin folder hasil clone, atau folder adapter platform yang sesuai, ke lokasi skill platformmu. Peta lokasi dan adapter ada di tabel Arsitektur di bawah.

Setelah instalasi, restart agent agar skill baru terdeteksi.

## 📦 npm

Repository ini sekaligus adalah paket npm bernama `verbadoc` dengan binary CLI `verbadoc`. Setelah paket dipublish ke npm registry oleh maintainer, bentuk pendek berikut juga berlaku:

```bash
npx verbadoc
npm install -g verbadoc
```

Publish dilakukan maintainer dengan:

```bash
npm login
npm publish
```

## 🔄 Alur Sistem

```text
Dokumen Masuk
   ↓
Pahami Jenis, Tujuan, dan Penilai
   ↓
Analisis Suara Penulis
   ↓
Diagnosis: Bahasa, Fakta, Struktur, Logika
   ↓
Pilih Level Editing Paling Rendah yang Cukup
   ↓
Revisi Bagian yang Disetujui Saja
   ↓
Verifikasi Fakta dan Konsistensi Antarbab
   ↓
Bandingkan Asli vs Revisi (BETTER / EQUIVALENT / WORSE)
   ↓
Terima, Pertahankan Asli, atau Kembalikan Perubahan
```

## ✍️ Cara Pakai

VerbaDOC aktif otomatis saat tugasnya menulis atau merevisi dokumen. Contoh permintaan:

```text
Humanize paragraf ini tanpa mengubah fakta dan sitasinya.
```

```text
Periksa logika bab ini: apakah kesimpulan benar benar didukung datanya?
```

```text
Revisi proposal kegiatan ini, jaga register formalnya, edit seperlunya saja.
```

```text
Evaluasi laporan akhir ini dari sudut pandang penilai.
```

SKILL.md adalah pusat kendali. Agent membaca modul `references/` hanya yang diminta oleh Reference Loading Rules di dalamnya, jadi tugas kecil tidak membayar biaya membaca delapan modul penuh.

## 📁 Struktur Repository

```text
VerbaDOC/
├── SKILL.md                          # Sumber kanonis, wajib dibaca
├── references/
│   ├── 01-human-writing.md           # Pola tulisan manusia, author voice
│   ├── 02-academic-writing.md        # Register, diksi, istilah, sitasi
│   ├── 03-sentence-and-paragraph.md  # Kalimat efektif, kohesi, koherensi
│   ├── 04-document-structure.md      # Genre, sistematika, 5W+1H
│   ├── 05-factual-integrity.md       # Fakta, angka, anti-fabricasi
│   ├── 06-logical-analysis.md        # Penalaran dan repetisi semantik
│   ├── 07-editing-protocol.md        # Level editing dan verifikasi
│   └── 08-evaluation-rubric.md       # Rubrik penilai dan laporan temuan
├── cli/
│   └── install.js                    # Installer npx / npm
├── .claude/skills/VerbaDOC/          # Stub discovery Claude Code
├── .cursor/rules/                    # Rule pointer Cursor
├── .gemini/skills/VerbaDOC/          # Stub discovery Gemini CLI
├── .opencode/skills/VerbaDOC/        # Stub discovery OpenCode
├── .codex/skills/VerbaDOC/           # Stub discovery Codex
├── .windsurf/rules/                  # Rule pointer Windsurf
├── AGENTS.md                         # Adapter generik / Codex / OpenCode
├── CLAUDE.md                         # Adapter Claude Code
├── GEMINI.md                         # Adapter Gemini CLI
├── package.json                      # Manifest npm
└── README.md
```

## 🧩 Arsitektur

| Komponen | Fungsi |
| -------- | ------ |
| `SKILL.md` | Pusat kendali: misi, workflow, aturan inti, dan aturan pemuatan referensi |
| `references/01` sampai `08` | Pendalaman per fungsi, dibaca sesuai kebutuhan tugas |
| `cli/install.js` | Installer npx dan npm, menyalin skill ke folder platform |
| `AGENTS.md`, `CLAUDE.md`, `GEMINI.md` | Adapter tipis per platform, hanya pointer ke SKILL.md |
| Folder `.claude`, `.cursor`, `.gemini`, `.opencode`, `.codex`, `.windsurf` | Stub discovery agar agent menemukan skill di lokasi standarnya |

Isi aturan tidak diduplikasi antar file. Semua adapter adalah pointer relatif ke `SKILL.md`, dan bila ada konflik, `SKILL.md` yang menang.

## 🌐 Kompatibilitas

| Platform | Cara menemukan VerbaDOC |
| -------- | ----------------------- |
| OpenCode | Folder `.opencode/skills/VerbaDOC/`, file `AGENTS.md`, atau installer `--platform opencode` |
| Claude Code | Folder `.claude/skills/VerbaDOC/`, file `CLAUDE.md`, atau installer `--platform claude` |
| Gemini CLI | Folder `.gemini/skills/VerbaDOC/`, file `GEMINI.md`, atau installer `--platform gemini` |
| OpenAI Codex | Folder `.codex/skills/VerbaDOC/`, file `AGENTS.md`, atau installer `--platform codex` |
| Cursor | Folder `.cursor/rules/` di dalam repository |
| Windsurf | Folder `.windsurf/rules/` di dalam repository |
| Agent generik lain | File `AGENTS.md` di root repository |

## 🚧 Status

| Komponen | Status |
| -------- | ------ |
| SKILL.md kanonis | ✅ Active |
| References 01-08 | ✅ Active |
| Adapter Claude, Cursor, Gemini, OpenCode, Codex, Windsurf | ✅ Active |
| Installer npx dari GitHub | ✅ Active |
| Paket npm `verbadoc` | 🟡 Siap publish, menunggu `npm publish` oleh maintainer |

## 📚 Dokumentasi

Dokumentasi skill tersedia di:

```text
SKILL.md
references/
AGENTS.md
```

## ⚠️ Limitasi

VerbaDOC tidak dapat menjamin hasil akhir apa pun dari detektor AI eksternal. Kualitas revisi tetap bergantung pada konteks dokumen, kelengkapan sumber, dan pemeriksaan manusia.

Hal yang tidak pernah dilakukan VerbaDOC:

* Mengarang fakta, angka, sitasi, kutipan, atau pengalaman pribadi
* Mengganti frasa formal akademik secara massal hanya agar terlihat berbeda
* Sengaja membuat typo, kesalahan tata bahasa, atau struktur yang diberantakkan
* Mengejar skor detektor dengan mengorbankan makna, fakta, atau suara penulis

## 📌 Prinsip Proyek

> **Do not rewrite a text to make it sound human. Understand the writer's intention, preserve their voice, and make the writing clearer, more precise, and more natural without changing what they actually mean.**
