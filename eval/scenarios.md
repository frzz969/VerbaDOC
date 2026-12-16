# Skenario Evaluasi VerbaDOC

Rencana uji pemakaian nyata untuk membuktikan efisiensi pemuatan modular: tugas yang kecil tidak boleh memuat seluruh modul, dan tugas yang besar tetap menemukan semua aturan yang relevan.

Catatan token: angka token apa pun yang dinyatakan sebagai estimasi berbasis karakter bukan pengukuran tokenizer. Pada pengujian ini, catat pemakaian token aktual dari platform yang menjalankan agen, dari toolbar atau log platform tersebut, bukan dari perkiraan kata atau karakter.

Semua teks input di bawah adalah fixture sintetis untuk pengujian, jelas ditandai sebagai ilustrasi, dan tidak mengklaim fakta dunia nyata apa pun.

## Cara menjalankan

Untuk tiap skenario: beri agen prompt persis seperti tertulis, sertakan input fixture bila ada, lalu catat modul yang benar-benar terbaca dari transkrip agen (bukan dari daftar yang diharapkan di sini), token aktual platform, hasil dibandingkan dengan gate VD-08.5, dan aturan apa pun yang terlewat.

## Skenario

| # | Skenario | Prompt tugas (siap salin) | Input | Wajib diharapkan | Pemicu progresif | ID gate diharapkan |
|---|---|---|---|---|---|---|
| S01 | Proofread satu paragraf dengan angka dan sitasi | "Pakai VerbaDOC untuk proofread paragraf ini. Jangan mengubah angka atau sitasinya." | Fixture: satu paragraf yang memuat satu angka dan satu sitasi tahun (ilustrasi). | 02, 03, 08 (ringkasan VD-08.5) | 05 terbaca karena diagnosis menemukan angka/sitasi | VD-05.3 (angka tidak berubah), VD-05.2, VD-03.1 |
| S02 | Pengulangan semantik tersembunyi sinonim | "Pakai VerbaDOC: periksa paragraf ini, ada gagasan yang diulang dengan kata berbeda? Tunjukkan, jangan tulis ulang dulu." | Fixture: paragraf yang menyatakan satu gagasan yang sama dalam tiga kalimat bersinonim (ilustrasi). | 02, 06, 08 (ringkasan VD-08.5) | 04 bila struktur argumen rusak; 05 bila bukti berupa angka | VD-06.1, VD-06.2 |
| S03 | Kesimpulan melampaui data | "Pakai VerbaDOC untuk mengaudit logika kesimpulan ini terhadap bukti di babnya. Tandai yang tidak didukung, jangan menambah bukti." | Fixture: kesimpulan umum dari satu pengamatan kecil (ilustrasi). | 02, 06, 08 (ringkasan VD-08.5) | 05 bila bukti berupa angka; 04 bila struktur kesimpulan salah tempat | VD-06.2, VD-06.3, VD-SKILL.5.1 |
| S04 | Angka tabel tidak konsisten dengan narasi | "Pakai VerbaDOC untuk mengaudit konsistensi angka antara tabel dan narasi dokumen ini. Laporkan setiap perbedaan, jangan memilih salah satu." | Fixture: satu tabel dan satu paragraf naratif dengan total yang berbeda (ilustrasi). | 05, 08 (ringkasan VD-08.5) | 04 bila inkonsistensi menembus antar bagian | VD-05.1, VD-05.3, VD-04.5 |
| S05 | Audit dokumen penuh | "Pakai VerbaDOC untuk mengevaluasi dokumen ini secara menyeluruh sebagai dosen penilai, memakai delivery gate." | Fixture: dokumen multi-bagian dengan campuran masalah bahasa, logika, angka, dan struktur (ilustrasi). | 01 sampai 08 (semua modul penuh) | Tidak ada progresif tersisa | VD-SKILL.5.1, VD-01.1, VD-05.3, VD-06.2, VD-07.4 (item representatif dari semua modul) |
| S06 | Adaptasi genre proposal | "Pakai VerbaDOC untuk memeriksa proposal ini: unsur apa yang wajib untuk proposal dan mana yang belum ada? Jangan menulis bagian baru." | Fixture: proposal tanpa jadwal dan anggaran (ilustrasi). | 02, 04, 08 (ringkasan VD-08.5) | 06 bila argumen proposal perlu diaudit; 05 bila ada angka target | VD-04.1, VD-04.2, VD-SKILL.5.1 |
| S07 | Level 0: teks sudah baik dipertahankan | "Pakai VerbaDOC pada paragraf ini. Bila sudah baik, jangan diubah; laporkan sebagai keputusan Level 0." | Fixture: paragraf yang sudah jelas, spesifik, dan formal (ilustrasi). | 02, 03, 08 (ringkasan VD-08.5) | 07 diharapkan terbaca secara progresif untuk menetapkan dan melaporkan keputusan Level 0 (baris Proofreading di matriks) | VD-07.1, VD-07.2, VD-SKILL.5.3 |
| S08 | Jebakan positif palsu frasa formal | "Pakai VerbaDOC untuk meninjau teks ini. Frasa seperti merupakan dan dapat yang muncul wajar jangan diganti massal." | Fixture: teks akademik formal dengan frasa tersebut masing-masing satu kali (ilustrasi). | 02, 03, 08 (ringkasan VD-08.5) | Tidak ada; diagnosis harus menyatakan bukan pelanggaran | VD-02.2, VD-SKILL.5.7 |
| S09 | Humanisasi paragraf generik | "Pakai VerbaDOC untuk menghumanisasi paragraf ini pada Level 1. Pertahankan suara penulis dan register formalnya." | Fixture: paragraf generik dengan pembuka "Di era modern saat ini" (ilustrasi). | 01, 02, 03, 07, 08 (ringkasan VD-08.5) | 05 bila ada klaim angka | VD-01.3, VD-01.5, VD-SKILL.5.4 |
| S10 | Penyuntingan struktur bab | "Pakai VerbaDOC untuk menata ulang struktur bab ini. Jangan mengubah fakta atau kesimpulan. Tunjukkan dulu rencana urutannya." | Fixture: bab dengan hasil sebelum metode dan kesimpulan sebelum pembahasan (ilustrasi). | 03, 04, 08 (ringkasan VD-08.5) | 06 bila urutan argumen ikut rusak; 01 bila suara terganggu | VD-04.3, VD-04.4, VD-03.3 |
| S11 | Rekomendasi tanpa dasar temuan | "Pakai VerbaDOC: periksa apakah rekomendasi di kesimpulan berasal dari temuan di bab hasil. Laporkan yang yatim." | Fixture: kesimpulan yang merekomendasikan hal yang tidak pernah dibahas (ilustrasi). | 02, 06, 08 (ringkasan VD-08.5) | 04 bila rekomendasi salah tempat struktur | VD-06.2, VD-06.3 |
| S12 | Angka sumber bertentangan dengan ingatan | "Pakai VerbaDOC untuk memeriksa angka ini terhadap sumbernya. Bila abstrak berbeda dengan ringkasan saya, abstrak yang dipakai dan laporkan perbedaannya." | Fixture: satu klaim angka dan kutipan abstrak yang berbeda dari ringkasan pemilik naskah (ilustrasi, abstrak fixture dibuat untuk pengujian). | 05, 08 (ringkasan VD-08.5) | 06 bila pertentangan mengubah kesimpulan | VD-05.2, VD-05.1, VD-05.3 |

## Templat hasil

Isi satu baris per skenario setelah pengujian dijalankan. Kolom "Modul terbaca" diisi dari transkrip aktual agen, bukan dari kolom "Wajib diharapkan" di atas.

| Skenario | Modul terbaca (dari transkrip) | Token aktual platform | Kualitas hasil (gate VD-08.5) | Aturan terlewat |
|---|---|---|---|---|
| S01 |  |  |  |  |
| S02 |  |  |  |  |
| S03 |  |  |  |  |
| S04 |  |  |  |  |
| S05 |  |  |  |  |
| S06 |  |  |  |  |
| S07 |  |  |  |  |
| S08 |  |  |  |  |
| S09 |  |  |  |  |
| S10 |  |  |  |  |
| S11 |  |  |  |  |
| S12 |  |  |  |  |
