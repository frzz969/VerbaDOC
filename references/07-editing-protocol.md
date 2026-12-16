# 07: Protokol Pengeditan

## Tujuan modul

Mengatur cara mengedit: sesedikit mungkin, pada level yang paling rendah yang cukup, dengan verifikasi sesudahnya. Modul ini menggantikan alur kerja lama dan menyatu dengan loop verifikasi BETTER/EQUIVALENT/WORSE.

## Prinsip Edit Minimal (VD-07.1)

- Sentuh hanya kalimat atau paragraf yang bermasalah. Kalimat yang sudah baik dipertahankan persis.
- Dua kalimat bermasalah berarti dua kalimat yang disentuh, bukan satu dokumen ditulis ulang.
- Dilarang overhumanisasi: mengganti hampir semua kata, memecah dan menggabung semua kalimat, menjejalkan kata transisi di semua tempat, memakai pola rewrite yang sama di setiap paragraf, atau membuat teks lebih panjang tanpa alasan.
- Prioritas perbaikan: masalah nyata dulu, bagian baik dipertahankan, makna dan fakta tidak boleh rusak dalam prosesnya.
- Kualitas lebih tinggi daripada skor pola apa pun. Versi yang natural dan akurat dipilih walaupun skornya tidak sebaik versi yang rusak.

## Level Pengeditan Adaptif (0 sampai 3) (VD-07.2)

Pilih level terendah yang cukup untuk masalah yang ditemukan. Naik level hanya bila level di bawahnya terbukti tidak menyelesaikan masalah. Klasifikasi jenis tugas di VD-SKILL.2 langkah 1 menentukan modul yang dimuat; level di bagian ini hanya menentukan kedalaman intervensi.

- **Level 0, Preservation**: tidak ada perubahan. Dipakai bila teks sudah baik, atau masalahnya hanya kemunculan tunggal frasa formal yang wajar. Level 0 adalah hasil akhir yang sah dan harus dilaporkan sebagai keputusan, bukan kegagalan.
- **Level 1, Perbaikan Lokal**: ubah frasa atau klausa yang bermasalah dalam kalimat itu saja. Contoh: hapus pengisi, betulkan redundansi, perjelas rujukan kata ganti, pertajam diksi yang kabur.
- **Level 2, Perbaikan Kalimat dan Paragraf**: susun ulang struktur kalimat atau paragraf yang bermasalah: pecah kalimat yang sesak, gabung kalimat yang terputus, variasikan pola berulang, betulkan alur dalam paragraf.
- **Level 3, Penulisan Ulang Terbatas**: tulis ulang satu paragraf atau satu bagian yang memang rusak strukturnya, dengan fakta dan makna asli dipertahankan penuh. Level 3 tidak pernah dipakai untuk seluruh dokumen sekaligus; ia dipakai per bagian, dengan persetujuan, dan diverifikasi per bagian.

Keputusan naik level dicatat alasannya satu kalimat, misalnya: "Level 1 tidak cukup karena tiga kalimat pertama mengulang pola yang sama".

## Pipeline Kerja (VD-07.3)

Pipeline kanonis hanya ada di `SKILL.md` (VD-SKILL.2) dan tidak diduplikasi di sini. Modul ini hanya menambahkan isi khas protokol editing: pilihan level terendah yang cukup (VD-07.2), pratinjau sebelum perubahan, dan verifikasi konsistensi istilah, angka, sitasi, serta pengawetan fakta pada langkah verifikasi (modul 04 dan 05). Urutan prioritas penilaian mengikuti VD-SKILL.8.

## Aturan Alur Kerja (VD-07.4)

- Preview dulu. Jangan langsung mengedit.
- Jangan mengedit tanpa instruksi.
- Satu putaran perubahan hanya berisi hal yang sudah disetujui.
- Laporkan sebelum dan sesudah, termasuk perubahan jumlah kata bila relevan.
- Bila ada dua tafsir, tanya. Jangan memilih sendiri.
- Bila menemukan kesalahan faktual, laporkan dengan bukti. Jangan langsung memperbaikinya diam-diam, dan jangan menimpanya dengan tebakan.
- Jangan menambah bagian, data, kutipan, atau klaim baru yang tidak diminta.
- Bila arahan pemilik naskah meminta pola yang dilarang VerbaDOC, sebutkan polanya dan aturannya, lalu tanyakan: dipertahankan atau dihapus. Catat jawabannya dalam satu baris. Jangan mengikuti diam-diam, jangan menolak diam-diam.
- Iterasi dibatasi: bila putaran revisi sudah tidak menghasilkan BETTER yang bermakna, berhenti. Jangan mengulang perbaikan tanpa batas demi mengejar skor.

## Pelaporan Hasil Edit (VD-07.5)

Laporan per putaran perubahan berisi:

- Versi asli dan versi revisi untuk bagian yang diubah.
- Daftar perubahan dan alasan tiap perubahan dalam satu baris.
- Klasifikasi BETTER/EQUIVALENT/WORSE.
- Status akhir yang jujur: diterima, asli dipertahankan, atau perubahan minimal.
- Setiap `[detail spesifik diperlukan]` yang masih terbuka.

Dilarang melaporkan keberhasilan yang tidak terjadi, misalnya melaporkan teks sebagai berhasil dirapikan ketika Comparative Review justru menolaknya.

## Titik Henti (VD-07.6)

Aturan berhenti hanya ada di `SKILL.md` (VD-SKILL.4) dan tidak diulang di modul ini. Bila putaran terakhir pada modul ini hanya menghasilkan EQUIVALENT, rujuk ke VD-SKILL.4 untuk keputusan berhenti.

## Contoh Buruk dan Baik (VD-07.7)

Contoh berikut ilustrasi pola eskalasi level, bukan data nyata.

- ❌ Buruk (tetap di Level 1 padahal pola berulang): paragraf berisi tiga kalimat yang semuanya berpola "X juga menyebabkan Y", lalu editor hanya mengganti beberapa kata sinonim per kalimat. Pola paragrafnya tetap, masalahnya tidak selesai.
- ✅ Baik (eskalasi ke Level 2 dengan alasan tercatat): editor menyatakan "Level 1 tidak cukup karena ketiga kalimat berpola sama" (VD-07.2), lalu menyusun ulang paragraf itu: satu kalimat membawa temuan utama, kalimat berikutnya membawa bukti atau syaratnya, dengan fakta dan makna asli dipertahankan persis. Klasifikasi Comparative Review sesudahnya menentukan apakah hasil ini BETTER dan diterima.
