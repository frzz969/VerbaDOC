<h1 align="center">VerbaDOC</h1>

<p align="center">

![Agent Skill](https://img.shields.io/badge/Agent%20Skill-Instruksi%20Markdown-2563EB?style=flat-square)
![Humanisasi Dokumen](https://img.shields.io/badge/Humanisasi%20Dokumen-Penyuntingan%20Dokumen-0F766E?style=flat-square)
![Pelestarian Suara Penulis](https://img.shields.io/badge/Suara%20Penulis-Pelestarian-7C3AED?style=flat-square)
![Anti-Fabricasi](https://img.shields.io/badge/Anti--Fabricasi-Integritas%20Faktual-B45309?style=flat-square)
![Penyuntingan Adaptif](https://img.shields.io/badge/Penyuntingan%20Adaptif-Level%200--3-4F46E5?style=flat-square)
![Audit Logika](https://img.shields.io/badge/Audit%20Logika-Penalaran%20%26%20Bukti-0891B2?style=flat-square)
![Penulisan Akademik](https://img.shields.io/badge/Penulisan%20Akademik-Dokumen%20Bahasa%20Indonesia-059669?style=flat-square)
![Modul Referensi](https://img.shields.io/badge/Modul%20Referensi-8%20Modul-334155?style=flat-square)
![Instalasi npx](https://img.shields.io/badge/Instalasi%20npx-dari%20GitHub-111827?style=flat-square)

</p>

<p align="center">

![Claude Code](https://img.shields.io/badge/Claude%20Code-Didukung-6F5BD6?style=flat-square)
![Codex](https://img.shields.io/badge/Codex-Didukung-111827?style=flat-square)
![Gemini CLI](https://img.shields.io/badge/Gemini%20CLI-Didukung-1D4ED8?style=flat-square)
![OpenCode](https://img.shields.io/badge/OpenCode-Didukung-0F766E?style=flat-square)
![Cursor](https://img.shields.io/badge/Cursor-Didukung-334155?style=flat-square)
![Windsurf](https://img.shields.io/badge/Windsurf-Didukung-0EA5E9?style=flat-square)

</p>

<p align="center">

Skill penulisan dan humanisasi dokumen untuk agen AI. VerbaDOC membantu menulis dan merevisi dokumen akademik dan profesional dalam bahasa Indonesia: laporan, proposal, skripsi, makalah, kajian, dan dokumen resmi. Semua itu dilakukan tanpa mengubah makna, fakta, sitasi, atau suara penulis.

</p>

## Apa itu VerbaDOC?

VerbaDOC adalah skill agen AI yang didistribusikan sebagai instruksi Markdown. [`SKILL.md`](SKILL.md) adalah satu-satunya sumber kebenaran: aturan inti, alur kerja, dan matriks pemuatan referensi. Panduan rinci ada di delapan modul dalam [`references/`](references/), yang dimuat sesuai kebutuhan tugas. Berkas pointer kecil untuk tiap platform agen hanya menunjuk kembali ke `SKILL.md` dan tidak menduplikasi isinya.

Humanisasi dalam skill ini berarti mengubah teks akademik yang generik dan berpola menjadi teks akademik yang lebih natural, spesifik, jelas, dan bervariasi, dalam register formal yang sama. Humanisasi tidak pernah berarti membuat dokumen formal terdengar seperti pesan percakapan.

## Filosofi Inti

- Akurasi sebelum kefasihan.
- Makna sebelum gaya.
- Suara penulis sebelum kesempurnaan generik.
- Bukti sebelum persuasi.
- Intervensi minimal sebelum penulisan ulang yang tidak perlu.

Setiap revisi diverifikasi terhadap versi aslinya dan diklasifikasikan sebagai BETTER, EQUIVALENT, atau WORSE. Hanya BETTER yang diterima. EQUIVALENT berarti versi asli dipertahankan atau diubah seminimal mungkin, dan WORSE ditolak lalu dikembalikan ke versi asli.

## Fitur Utama

- **Pelestarian suara penulis**: kebiasaan penulis asli yang konsisten dipertahankan; yang menjadi sasaran hanya pola mesin yang generik.
- **Pekerjaan kalimat dan paragraf**: gerbang efektivitas enam kriteria (kelugasan, ketepatan, kejelasan, kehematan, keutuhan, kesejajaran), pembersihan redundansi, kohesi versus koherensi, dan aturan pembuka paragraf.
- **Audit logika**: klaim, bukti, kausalitas, dan batas kesimpulan diperiksa per modul, ditambah deteksi pengulangan semantik. Audit menandai celah; ia tidak pernah mengarang bukti untuk menutup celah.
- **Integritas faktual**: angka tetap membawa sumber, tahun, dan label asal (pencatatan, model, pengukuran, survei, estimasi); fakta, sitasi, dan istilah teknis dipertahankan selama revisi, dan detail yang hilang ditandai `[detail spesifik diperlukan]` alih-alih dikarang.
- **Level penyuntingan adaptif 0 sampai 3**: dari "tidak diubah sama sekali" (Level 0, hasil yang sah) sampai penulisan ulang terbatas pada satu bagian yang rusak (Level 3), selalu level terendah yang menyelesaikan masalah.
- **Rubrik penilai**: delivery gate yang itemnya menyebut ID aturan bernomor (`VD-...`), sehingga setiap temuan bisa ditelusur kembali ke aturan persis yang diverifikasinya.

## Cara Kerja VerbaDOC

`SKILL.md` menjalankan pipeline tetap untuk setiap tugas menulis atau merevisi:

1. **Pemahaman Dokumen**: tujuan, jenis dokumen, penilai, dan batasan.
2. **Analisis Suara Penulis**: register dan kebiasaan yang harus dipertahankan.
3. **Analisis Diagnostik**: masalah dipetakan per kalimat atau paragraf sebelum apa pun diubah.
4. **Penyuntingan Adaptif**: level penyuntingan terendah yang cukup, dengan pratinjau terlebih dahulu.
5. **Verifikasi Konsistensi dan Fakta**: istilah, angka, sitasi, dan klaim diperiksa ulang antar bagian.
6. **Tinjauan Perbandingan**: versi asli dibandingkan dengan revisi, diklasifikasikan BETTER, EQUIVALENT, atau WORSE.
7. **Keputusan Akhir**: terima, pertahankan versi asli, atau kembalikan, dengan pelaporan yang jujur.

Modul referensi dimuat berdasarkan klasifikasi tugas sebagaimana ditetapkan dalam matriks Aturan Pemuatan Referensi di `SKILL.md`: modul wajib baris tugas dimuat di awal, modul lain dimuat progresif bila diagnosis memicunya. Misalnya, humanisasi satu paragraf memuat modul 01, 02, 03, dan ringkasan gate 08 di awal, sedangkan evaluasi laporan akhir yang menyeluruh memuat kedelapan modul.

## Agen AI yang Didukung dan Kompatibilitas

`SKILL.md` di akar repo bersifat kanonis untuk semua platform. Setiap platform mendapat pointer tipis, bukan salinan aturan:

| Platform | Titik masuk | Cara mencapai skill kanonis |
|---|---|---|
| OpenCode, Codex, agen generik | `AGENTS.md` | Pointer ke `SKILL.md` dan `references/` |
| Claude Code | `CLAUDE.md`, `.claude/skills/VerbaDOC/SKILL.md` | Instruksi proyek plus stub penemuan yang menunjuk ke `SKILL.md` di akar |
| Gemini CLI | `GEMINI.md`, `.gemini/skills/VerbaDOC/SKILL.md` | Instruksi proyek plus stub penemuan |
| Cursor | `.cursor/rules/VerbaDOC.mdc` | Pointer rule ke `SKILL.md` di akar |
| Windsurf | `.windsurf/rules/VerbaDOC.md` | Pointer rule ke `SKILL.md` di akar |
| Codex (direktori skill) | `.codex/skills/VerbaDOC/SKILL.md` | Stub penemuan yang menunjuk ke `SKILL.md` di akar |
| OpenCode (direktori skill) | `.opencode/skills/VerbaDOC/SKILL.md` | Stub penemuan yang menunjuk ke `SKILL.md` di akar |

Bila ada konflik, `SKILL.md` kanonis di akar selalu menang atas adapter dan modul referensi.

## Struktur Repo

```text
VerbaDOC/
├── SKILL.md                      Skill kanonis: aturan inti, alur kerja, matriks pemuatan
├── README.md                     Berkas ini
├── package.json                  Metadata installer (memungkinkan npx dari GitHub)
├── AGENTS.md                     Pointer agen generik
├── CLAUDE.md                     Pointer Claude Code
├── GEMINI.md                     Pointer Gemini CLI
├── cli/
│   └── install.js                Installer yang dipakai perintah npx di bawah
├── references/
│   ├── 01-human-writing.md       Penulisan natural, suara penulis, ritme, pembuka paragraf
│   ├── 02-academic-writing.md    Guardrail register formal, diksi, larangan gaya
│   ├── 03-sentence-and-paragraph.md  Efektivitas kalimat, kohesi, koherensi
│   ├── 04-document-structure.md  Adaptasi genre, 5W+1H, alur, konsistensi
│   ├── 05-factual-integrity.md   Angka, sumber, pengawetan fakta
│   ├── 06-logical-analysis.md    Pengulangan semantik, audit penalaran logis
│   ├── 07-editing-protocol.md    Level penyuntingan 0 sampai 3, alur kerja, pelaporan
│   └── 08-evaluation-rubric.md   Rubrik penilai dan delivery gate
├── .claude/skills/VerbaDOC/      Stub penemuan Claude Code
├── .codex/skills/VerbaDOC/       Stub penemuan Codex
├── .gemini/skills/VerbaDOC/      Stub penemuan Gemini CLI
├── .opencode/skills/VerbaDOC/    Stub penemuan OpenCode
├── .cursor/rules/                Pointer rule Cursor
└── .windsurf/rules/              Pointer rule Windsurf
```

## Instalasi dan Penyiapan

Syarat: Node.js 18 atau lebih baru untuk perintah installer.

Pasang ke direktori skill agen Anda langsung dari GitHub. Tidak perlu akun atau login:

```bash
npx -y github:frzz969/VerbaDOC verbadoc
```

Opsi yang berguna (lihat `cli/install.js`):

```bash
# Pasang hanya untuk platform tertentu
npx -y github:frzz969/VerbaDOC verbadoc --platform opencode,claude

# Pratinjau tujuan salinan tanpa menulis apa pun
npx -y github:frzz969/VerbaDOC verbadoc --dry-run

# Salin folder skill ke satu tujuan persis
npx -y github:frzz969/VerbaDOC verbadoc --dest ./my-skills/VerbaDOC
```

Alternatifnya, pasang dengan skills CLI:

```bash
npx skills add frzz969/VerbaDOC
```

Atau manual: clone repository ini lalu salin foldernya ke direktori skill platform Anda (`~/.config/opencode/skills/VerbaDOC`, `~/.claude/skills/VerbaDOC`, `~/.gemini/skills/VerbaDOC`, `~/.codex/skills/VerbaDOC`, `~/.cursor/skills/VerbaDOC`, atau `~/.windsurf/skills/VerbaDOC`). Untuk Cursor dan Windsurf juga tersedia berkas pointer rule dari `.cursor/rules/` atau `.windsurf/rules/` yang dapat disalin ke proyek Anda. Mulai ulang agen Anda setelahnya agar skill ditemukan.

Catatan: paket ini tidak diterbitkan ke registry npm. `package.json` ada agar `npx` dapat menjalankan installer langsung dari GitHub.

## Penggunaan

Setelah terpasang, jelaskan tugasnya seperti biasa dan sebutkan VerbaDOC bila Anda ingin aturannya diterapkan. Contoh:

```text
Pakai VerbaDOC untuk merevisi bab skripsi ini. Pertahankan suara penulis dan semua sitasi apa adanya.
```

```text
Humanisasi paragraf ini dengan VerbaDOC pada Level 1 saja. Jangan sentuh kalimat yang sudah baik.
```

```text
Audit logika proposal ini dengan VerbaDOC: periksa klaim terhadap buktinya dan tandai yang tidak didukung. Jangan menambah data baru.
```

```text
Nilai laporan akhir ini sebagai dosen penilai, memakai delivery gate VerbaDOC. Tulis temuan beserta ID aturannya.
```

Level penyuntingan dapat diminta dalam prompt: Level 0 (pertahankan apa adanya), Level 1 (perbaikan lokal saja), Level 2 (penyusunan ulang kalimat dan paragraf), Level 3 (penulisan ulang terbatas pada satu bagian yang rusak). Bila level tidak diminta, agen memilih level terendah yang cukup dan melaporkannya.

## Contoh: Sebelum dan Sesudah

Satu pasang ilustrasi dari [`references/03-sentence-and-paragraph.md`](references/03-sentence-and-paragraph.md) (parataxis, ditampilkan sebagai contoh pola, bukan data nyata):

> ❌ Buruk: "Data masuk. Petugas memeriksa. Berkas disetujui. Pasien dipanggil."
>
> ✅ Baik: "Setelah petugas memeriksa berkas yang masuk, berkas disetujui dan pasien dipanggil ke ruang layanan."
>
> Revisi ini menyatakan urutan dan hubungannya, bukan menyerahkan pembaca untuk menebaknya.

Pasangan Buruk/Baik lainnya ada di [`references/01-human-writing.md`](references/01-human-writing.md) dan [`references/06-logical-analysis.md`](references/06-logical-analysis.md).

## Konfigurasi dan Kustomisasi

Tidak ada berkas konfigurasi. Kenob yang tersedia hanyalah:

- Flag installer: `--platform`, `--dest`, dan `--dry-run` (lihat Instalasi).
- Direktori skill per platform dan berkas pointer dalam Struktur Repo.
- Matriks Aturan Pemuatan Referensi di `SKILL.md`, yang menentukan modul mana yang dimuat untuk tugas apa. Ubah matriks itu, bukan adapter, untuk mengubah perilaku pemuatan.
- Level penyuntingan yang diminta dalam prompt (0 sampai 3), per `references/07-editing-protocol.md`.

Untuk mengubah aturannya sendiri, edit `SKILL.md` atau modul referensi yang relevan. Adapter adalah pointer dan bukan tempat mengubah aturan.

## Prinsip Penulisan dan Standar Kualitas

Seluruh aturan ada di `SKILL.md` dan modul referensi. Ringkasnya: frasa formal akademik yang muncul tunggal dan wajar bukan pelanggaran dan tidak pernah diganti massal; pola dinilai dari frekuensi, konteks, dan kombinasinya. Klaim maksimum membawa syaratnya, angka membawa sumber dan label asal, istilah teknis dijelaskan sekali pada kemunculan pertama, dan ketidaksempurnaan yang direkayasa (slang, typo yang disengaja, anekdot paksa) dilarang. Laporan tentang teks memakai bahasa jujur seperti "terindikasi", "perlu ditinjau", dan confidence rendah/sedang/tinggi, tanpa klaim kepastian tentang detektor.

## Keterbatasan

- VerbaDOC memperbaiki dokumen; ia tidak menjamin skor atau hasil detektor apa pun, dan tidak pernah menyatakan vonis "100% AI" atau sejenisnya tentang sebuah teks.
- Skill ini disetel untuk register akademik dan profesional bahasa Indonesia. Menerapkannya pada tulisan santai atau media sosial berada di luar cakupannya.
- Penilaian manusia tetap diperlukan: makna yang ambigu ditandai untuk penulis atau penilai, bukan ditebak.
- Referensi dimuat sesuai kebutuhan, sehingga agen yang melewatkan matriks pemuatan akan melewatkan aturan yang relevan.

## Kontribusi

Fork, buat branch, lalu buka pull request. Pertahankan `SKILL.md` sebagai satu-satunya sumber kebenaran: tambahkan aturan ke `SKILL.md` atau modul referensi yang tepat dengan ID `VD-...` yang stabil, pertahankan adapter sebagai pointer tipis, dan jangan menduplikasi teks aturan ke berkas platform. Jaga contoh tetap ilustratif dan bebas fakta karangan.

## Lisensi

Belum ada berkas `LICENSE` di repository ini, jadi README ini tidak memberikan lisensi apa pun. Field `license` di `package.json` hanya metadata sampai berkas lisensinya ditambahkan.

## Ucapan Terima Kasih

Dibangun dari kriteria penulisan akademik yang telah mapan (termasuk kriteria efektivitas kalimat Trismanto yang dipakai di modul 03) dan pola teks hasil AI yang terdokumentasi oleh penulis skill yang karyanya menjadi dasar aturan anti-slop dan humanisasi ini. Lihat modul-modulnya langsung untuk aturan yang disarikan dari sumber-sumber tersebut.
