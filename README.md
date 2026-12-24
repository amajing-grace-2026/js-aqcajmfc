# Penyusun Jadwal Sound (PWA)

Aplikasi web (bisa di-install di HP) untuk menyusun jadwal pelayan sound bulanan.

1. **Izin** — tempel daftar "tidak bisa" dari grup WA, tekan *Baca daftar*, periksa hasilnya per orang.
2. **Acara khusus** — tambahkan acara (Tahun Baru, Natal, Senior, dll.) bila ada.
3. **Jadwal** — jadwal tersusun otomatis mengikuti aturan di [ATURAN.md](ATURAN.md); nama bisa diganti manual, lalu salin teks WA / CSV / cetak PDF.

## Versi 2.0 (folder `v2/`)
Versi 1 tetap di alamat utama dan tidak diubah (backup: tag `v1.0`). Versi 2.0 ada di `/v2/` dengan tambahan:
- **Berturut-turut** — atur siapa saja yang boleh merangkap tugas di hari yang sama (mis. Victor BC VOLTAGE + BC ARMY OF GOD).
- **Simpan / buka file progres** — simpan pekerjaan ke file `.json` kapan saja (sebelum atau sesudah jadwal disusun), lalu buka lagi nanti.
- **Kunci** — tetapkan orang tertentu di tanggal, ibadah dan posisi tertentu; tidak berubah saat disusun ulang.
- **Event tambahan** di hari apa saja (Senin–Minggu) dengan jumlah FOH / Stage / BC yang bisa diatur.
- **Cari pengganti** (tombol ⇄ di tabel jadwal) — daftar orang yang tidak izin dan tidak bentrok, yang tugasnya paling sedikit di atas.
- **Batalkan / Ulangi** — mengembalikan perubahan jadwal (susun ulang, ganti nama, kunci, +/−), paling banyak 20 langkah per bulan.
- **Pemerataan antar bulan** — memperhitungkan jadwal tersimpan sampai 3 bulan sebelumnya; bisa dimatikan di tab Aturan.
- **Beban dihitung per tugas**, bukan per hari (BC VOLTAGE + BC ARMY OF GOD = 2), dan **jadwal per orang** tampil di bawah tabel jadwal.
- **PDF per orang** — tombol 🖨️ PDF di kartu tiap orang, atau *Cetak semua* (1 lembar 1 orang).

Semua data tersimpan di perangkat masing-masing (localStorage), tidak dikirim ke server mana pun.
