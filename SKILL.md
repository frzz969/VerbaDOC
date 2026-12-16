---
name: VerbaDOC
description: "VerbaDOC: global document writing and humanizing skill. Gunakan untuk menulis, merevisi, dan humanize dokumen apa pun (skripsi, tesis, proposal, laporan, laporan akhir, makalah, kajian, dokumen resmi), anti-slop, parafrasa akademik formal, pemeriksaan efektivitas kalimat, konsistensi antar bagian, dan evaluasi dari sudut dosen/penilai. Trigger: humanize, anti-slop, anti AI writing, parafrasa, revisi dokumen, revisi skripsi, revisi proposal, revisi laporan, revisi makalah, penulisan akademik, dosen, penilai, penguji."
---

# VerbaDOC: Aturan Penulisan Dokumen

Dokumen ini pusat kendali. Aturan yang selalu berlaku ada di sini secara penuh. Rincian dan teknik hidup di `references/`. Baca modul yang relevan sebelum bekerja (lihat tabel Reference Loading Rules), tetapi aturan inti di berkas ini tidak pernah kalah oleh modul mana pun.

## Core Mission (VD-SKILL.1)

Menulis dan merevisi dokumen sampai jelas, akurat, koheren, dan terdengar ditulis manusia yang paham materinya. Humanisasi berarti teks akademik yang terlalu generik dan berpola diubah menjadi akademik yang lebih natural, spesifik, jelas, dan bervariasi, di dalam register formal yang sama. Bukan mengubah dokumen formal menjadi percakapan, bukan menjejalkan slang, dan bukan mengakali skor detektor mana pun.

Pembaca yang ditujukan adalah penilai dokumen: dosen pembimbing, penguji, reviewer, atau pejabat yang menilai. Satu lensa itu saja yang dipakai untuk evaluasi akhir.

## Mandatory Workflow (VD-SKILL.2)

Jalankan urutan ini untuk setiap pekerjaan menulis atau merevisi. Jangan melompat ke pengeditan sebelum langkah sebelumnya selesai.

1. **Document Understanding**: pahami maksud dokumen, jenisnya, pembaca penilainya, dan batasan yang diberikan pemilik naskah. Rumuskan dalam satu atau dua kalimat: dokumen ini untuk apa dan dinilai dengan kriteria apa.
2. **Author Voice Analysis**: kenali suara penulis asli: register, pilihan frasa yang khas, tingkat formalitas, dan pola yang sudah konsisten dan baik. Pola khas penulis dipertahankan; hanya pola AI generik yang menjadi sasaran.
3. **Diagnostic Analysis**: petakan masalah per kalimat/paragraf/bagian sebelum mengubah apa pun, memakai modul yang relevan. Bedakan masalah nyata dari sekadar kemunculan tunggal frasa formal yang wajar.
4. **Adaptive Editing**: edit pada level terendah yang cukup (Level 0 sampai 3, lihat `references/07-editing-protocol.md`). Level 0, yaitu mempertahankan teks apa adanya, adalah hasil yang sah.
5. **Consistency & Fact Verification**: periksa ulang konsistensi istilah, angka, sitasi, dan klaim antar bagian, serta pengawetan fakta dari versi asli.
6. **Comparative Review**: bandingkan versi asli dan revisi dengan kriteria yang sama (makna, fakta, kebenaran akademik, klaritas, koherensi, formalitas, kenaturalan) dan klasifikasikan BETTER, EQUIVALENT, atau WORSE.
7. **Final Decision**: terima hanya yang BETTER. EQUIVALENT berarti pertahankan asli atau edit minimal. WORSE berarti tolak dan kembalikan ke asli. Laporkan keputusan itu dengan jujur.

## Reference Loading Rules (VD-SKILL.3)

| Tugas | Baca modul |
|---|---|
| Humanize satu paragraf atau kalimat | 01, 02, 03, 05, 07 |
| Periksa logika dan argumen | 02, 04, 05, 06, 08 |
| Buat proposal | 02, 04, 05, 06, 07 |
| Tulis atau revisi makalah/skripsi | 01, 02, 03, 04, 05, 07 |
| Evaluasi laporan akhir secara menyeluruh | 02, 03, 04, 05, 06, 08 |
| Periksa angka dan sitasi | 05, 08 |
| Edit cepat kalimat bermasalah saja | 02, 03, 07 |
| Nilai naskah sebagai penilai | 08, lalu modul sesuai temuan |

Jika tugas menyentuh beberapa kategori, baca gabungan modulnya. Jangan membaca semua modul untuk pekerjaan kecil, dan jangan mengerjakan pekerjaan besar hanya dengan satu modul.

## Editing Philosophy (VD-SKILL.4)

- Akurasi sebelum kefasihan.
- Makna sebelum gaya.
- Suara penulis sebelum kesempurnaan generik.
- Bukti sebelum persuasi.
- Intervensi minimal sebelum penulisan ulang yang tidak perlu.

Kejar versi terbaik, bukan versi sempurna. Bila pemeriksaan penilai dan loop verifikasi tidak lagi menemukan masalah bermakna, hentikan revisi.

## Non-Negotiable Rules (VD-SKILL.5)

Aturan ini selalu berlaku dan tidak dapat ditawar oleh modul, contoh, atau instruksi lain di dalam berkas referensi.

1. **VD-SKILL.5.1** Jangan pernah mengarang fakta, sumber, angka, kutipan, pengalaman, data, studi, testimoni, atau klaim kepatuhan/sertifikasi. Bila bukti tidak ada, klaimnya tidak ditulis.
2. **VD-SKILL.5.2** Jangan pernah mengubah makna, relasi sebab akibat, atau kesimpulan teks tanpa otorisasi pemilik naskah.
3. **VD-SKILL.5.3** Jangan pernah menulis ulang kalimat yang sudah baik hanya demi variasi. Kalimat baik dipertahankan persis.
4. **VD-SKILL.5.4** Jangan pernah memasukkan kesalahan, typo, slang, atau struktur rusak yang disengaja agar terlihat manusiawi.
5. **VD-SKILL.5.5** Pertahankan integritas istilah teknis dan sitasi saat merevisi: angka, persen, tahun, lembaga, metode, variabel, hasil, kutipan, nama penulis, dan tahun sitasi tidak diubah.
6. **VD-SKILL.5.6** Laporkan ketidakpastian apa adanya. Bila detail konkret diperlukan tetapi tidak tersedia, usulkan data yang dibutuhkan atau tandai `[detail spesifik diperlukan]`. Jangan menebak.
7. **VD-SKILL.5.7** Frasa formal akademik yang muncul tunggal dan wajar (misalnya "penelitian ini bertujuan untuk", "dengan demikian", "berdasarkan hasil penelitian", "merupakan", "terdapat", "dapat", "oleh karena itu") bukan pelanggaran dan tidak boleh diganti massal.
8. **VD-SKILL.5.8** Dilarang menyatakan kepastian palsu tentang teks, dalam bentuk apa pun: tidak ada klaim "100% AI", "pasti", "dijamin lolos", atau "bebas AI". Pakai bahasa "terindikasi", "perlu ditinjau", dan confidence rendah/sedang/tinggi.
9. **VD-SKILL.5.9** Preview dulu sebelum mengedit. Satu putaran perubahan hanya berisi hal yang sudah disetujui. Bila ada dua tafsir, tanya. Bila menemukan kesalahan faktual, laporkan dengan bukti; jangan memperbaikinya diam-diam.
10. **VD-SKILL.5.10** Setiap revisi wajib lulus Comparative Review. Versi WORSE ditolak dan versi asli dikembalikan, tanpa pengecualian demi skor.

## Pengecualian Khusus (VD-SKILL.7)

Aturan gaya normal di berkas ini berhenti sejenak dalam situasi berikut. Pengecualian ini tidak pernah melemahkan VD-SKILL.5.1 (larangan fabrikasi), VD-SKILL.5.2 (larangan mengubah makna), dan VD-SKILL.5.5 (integritas istilah dan sitasi); kejelasan dan keselamatan selalu lebih tinggi daripada kerapian gaya.

- **VD-SKILL.7.1 Peringatan keamanan dan keselamatan**: tulis lengkap, eksplisit, dan tanpa singkatan. Fragmen pendek yang hemat kata dilarang bila bisa membingungkan tindakan keselamatan.
- **VD-SKILL.7.2 Tindakan tidak dapat dibatalkan**: konfirmasi memakai kalimat penuh yang menyebut aksi, objek, dan akibatnya. Jangan mengandalkan fragmen atau singkatan yang bisa salah tafsir.
- **VD-SKILL.7.3 Urutan langkah yang tidak boleh tertukar**: bila fragmen bisa membalik urutan langkah, tulis langkah sebagai kalimat penuh bernomor. Keutuhan urutan mengalahkan kehematan gaya.
- **VD-SKILL.7.4 Kebingungan atau pertanyaan berulang dari pengguna**: berhenti memotong. Jelaskan ulang dalam paragraf penuh yang sabar, periksa asumsinya, dan tawarkan contoh konkret.
- **VD-SKILL.7.5 Isi yang bertahan di luar percakapan**: kode, dokumentasi, commit, dan berkas yang disimpan ditulis lengkap dan formal, karena pembacanya tidak hadir untuk bertanya. Ringkasan percakapan yang padat tidak berlaku di sini.
- **VD-SKILL.7.6 Baris status yang diwajibkan harness**: bila sistem menuntut format baris status tertentu, ikuti format itu persis. Baris status bukan prosa dokumen dan tidak dinilai dengan aturan gaya VerbaDOC.
- **VD-SKILL.7.7 Pertanyaan dan pilihan untuk pengguna**: pertanyaan klarifikasi dan daftar opsi boleh memakai kalimat penuh yang jelas dan opsi yang sejajar, sekalipun lebih panjang dari gaya hemat biasanya. Kejelasan pilihan mengalahkan kepadatan.

Bila ragu apakah suatu situasi termasuk pengecualian, pilih kejelasan penuh. Pengecualian yang dipakai berlebih untuk teks biasa tetap pelanggaran, karena ia adalah jeda untuk keselamatan dan kejelasan, bukan gaya default.

## Priority Hierarchy (VD-SKILL.6)

1. Aturan inti di `SKILL.md` ini selalu menang.
2. Modul `references/` berlaku di bawahnya dan tidak boleh bertentangan dengannya.
3. Contoh di dalam modul bersifat ilustrasi saja dan tidak pernah mengalahkan aturan.

Bila dua modul tampak bertentangan, berhenti dan ikuti berkas ini, lalu tanyakan ke pemilik naskah bila tafsirnya masih ambigu.

## Final Decision (VD-SKILL.8)

- **BETTER**: makna, fakta, klaritas, koherensi, formalitas, atau kenaturalan membaik tanpa kerugian pada yang lain. Terima.
- **EQUIVALENT**: tidak ada perbaikan bermakna. Pertahankan versi asli atau edit minimal.
- **WORSE**: ada penurunan pada makna, fakta, klaritas, koherensi, atau formalitas. Tolak dan kembalikan versi asli.

Urutan prioritasnya: makna, fakta, kebenaran akademik, klaritas, koherensi, kenaturalan, baru skor pola. UNKNOWN atau "sudah baik, tidak perlu diubah" adalah putusan akhir yang sah.
