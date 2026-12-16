# 06: Audit Logika dan Pengulangan Semantik

## Tujuan modul

Memeriksa apakah argumen dokumen runtut dari klaim sampai kesimpulan, dan apakah isi yang sama diulang dengan kata berbeda. Modul ini hanya mengaudit dan menandai. Ia tidak pernah mengarang bukti demi memperkuat argumen.

## Deteksi Pengulangan Semantik (Semantic Repetition Detection) (VD-06.1)

- Pengulangan semantik adalah gagasan yang sama disampaikan dua kali atau lebih dengan kalimat berbeda, sehingga paragraf terasa berputar di tempat.
- Tandanya: dua kalimat berurutan atau berdekatan yang bila salah satunya dihapus, tidak ada informasi yang hilang.
- Bedakan dari penegasan yang disengaja. Penegasan untuk transisi (masalah di pendahuluan, dijawab di kesimpulan) adalah struktur yang sah. Pengulangan di dalam satu paragraf yang sama hampir selalu redundansi.
- Perbaikannya: pertahankan versi yang paling spesifik dan paling terikat bukti, hapus atau gabung yang lain. Jangan mempertahankan keduanya hanya karena masing-masing terdengar bagus.
- Pengulangan istilah teknis yang dituntut topiknya bukan redundansi semantik. Yang ditandai adalah pengulangan gagasan, bukan pengulangan kata.
- Contoh pola (ilustrasi): kalimat pertama menyatakan waktu tunggu memburuk, kalimat berikutnya menyatakan hal yang sama dengan subjek berbeda, kalimat ketiga mengulanginya lagi sebagai penutup paragraf. Ketiganya tidak menambah informasi baru; satu kalimat yang spesifik cukup.

## Audit Penalaran Logis (Logical Reasoning Audit) (VD-06.2)

Periksa rantai argumen per klaim utama dengan empat pertanyaan:

1. **Klaim**: apa persisnya yang dinyatakan? Apakah klaimnya tunggal dan bisa diuji, atau berupa gabungan banyak hal dalam satu kalimat?
2. **Bukti**: bukti apa yang menopangnya di dokumen ini atau sumbernya? Apakah buktinya ada, relevan, dan cukup kuat untuk besarnya klaim?
3. **Kausalitas**: apakah hubungan sebab akibat dinyatakan dengan mekanisme, atau hanya kedekatan waktu/tempat yang diasumsikan menjadi sebab?
4. **Batas kesimpulan**: apakah kesimpulan tidak melampaui bukti? Klaim yang dibuktikan untuk satu tempat, satu periode, atau satu kelompok tidak boleh digeneralisasi tanpa syarat.

Yang ditandai dalam audit:

- Kontradiksi antar bagian: angka, arah hubungan, atau definisi yang berubah makna di bagian lain.
- Lompatan logis: kesimpulan yang tidak mengikuti premis yang diberikan.
- Generalisasi tanpa batas: hasil satu kasus dinyatakan berlaku umum tanpa kualifikasi.
- Sebab yang dinyatakan hanya dari korelasi, tanpa mekanisme atau penanda kehati-hatian.
- Istilah kunci yang bergeser makna di tengah dokumen (dibahas juga sebagai masalah konsistensi di modul 04).
- Rekomendasi yang tidak berasal dari temuan: saran yang muncul di kesimpulan tanpa pernah dibahas atau dibuktikan di badan teks.

## Celah Argumen (Argument Gaps) dan Batas Tindakan (VD-06.3)

- Celah yang ditemukan dilaporkan dengan lokasi dan jenisnya, misalnya: "klaim tanpa bukti di paragraf X", "lompatan dari data ke kesimpulan di bagian Y".
- Audit tidak boleh mengisi celah dengan bukti karangan, kutipan baru, atau data baru. Mengisi celah adalah keputusan pemilik naskah atau penulis, bukan editor.
- Bila celah bisa ditutup dengan materi yang sudah ada di dokumen (misalnya data di tabel yang belum dirujuk di teks), usulkan penautan itu secara eksplisit.
- Bila tidak bisa, tandai `[detail spesifik diperlukan]` atau serahkan sebagai temuan untuk penulis.
- Kekuatan audit ini justru pada kejujurannya: argumen yang lemah ditandai apa adanya, bukan dipercantik agar terlihat kuat.

## Contoh Buruk dan Baik (VD-06.4)

Contoh berikut ilustrasi pola penalaran, bukan temuan nyata.

- ❌ Buruk (pengulangan semantik): "Waktu tunggu meningkat. Hal ini terlihat dari waktu tunggu yang semakin lama. Dengan kata lain, pasien menunggu lebih lama dari sebelumnya." Tiga kalimat, satu gagasan, nol informasi baru.
- ✅ Baik: "Waktu tunggu pendaftaran meningkat selama tiga bulan terakhir [detail spesifik diperlukan: angka dan periode dari data layanan]." Satu kalimat yang menunjuk bukti yang dibutuhkan, tanpa pengulangan.
- ❌ Buruk (kesimpulan tanpa dukungan): "Berdasarkan satu kunjungan pada satu hari layanan, dapat disimpulkan bahwa sistem antrean di semua puskesmas telah membaik secara menyeluruh."
- ✅ Baik: "Pada satu hari kunjungan tersebut antrean tampak lebih pendek; kesimpulan tentang perbaikan menyeluruh memerlukan data dari lebih banyak hari layanan [detail spesifik diperlukan]." Kesimpulan dibatasi pada bukti yang benar-benar ada.
- ❌ Buruk (rekomendasi yatim): kesimpulan menyarankan pembelian perangkat lunak baru, padahal badan teks tidak pernah membahas perangkat lunak sama sekali.
- ✅ Baik: rekomendasi hanya menyebut perbaikan yang memang dibahas dan dibuktikan di badan teks, misalnya perbaikan jadwal loket, dan menandai kebutuhan data tambahan sebelum rekomendasi yang lebih besar diajukan.
