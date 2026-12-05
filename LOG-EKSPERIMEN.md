# Log eksperimen

Eksperimen B: PRD + Skill (UX-driven, dokumentasi lengkap)

Mata kuliah Rekayasa Interaksi, Worksheet 12 (Project Vibe Code). Penyusun dokumen dan peneliti: Mohammad Faiz Ulil Albab (202310370311424).

## Kondisi

| Item | Isi |
|---|---|
| Input dokumen | PRD.md, UX-SPEC.md, DESIGN-SYSTEM.md, INTERACTION-SPEC.md, ACCEPTANCE-CRITERIA.md, AGENTS.md |
| AI coding agent | Claude Code, subagent general-purpose, model Claude Opus 5.5 (sama untuk Eksperimen A dan B) |
| Isolasi | Agent hanya bekerja di folder repo ini dan hanya membaca dokumen di atas |
| Stack | Ditetapkan di PRD (NFR-07): React, Vite, TypeScript, localStorage, GitHub Pages |

## Catatan peneliti

Bagian ini ditulis peneliti: prompt yang diberikan ke agent (verbatim), waktu mulai dan selesai, serta setiap prompt revisi.

### Prompt awal

Waktu mulai: 2026-11-20 22:01 WIB

```text
Kamu adalah AI coding agent dalam sebuah eksperimen vibe coding.

Folder kerja: /Users/macbookpro/Downloads/Rekayasa Interaksi/ws12_vibecode/autoaudit-ws12-prd-skill
Bangun aplikasi sesuai dokumen di folder ini. Mulai dengan membaca AGENTS.md dan ikuti instruksinya.

Aturan eksperimen (sama untuk semua peserta):
1. Bekerja dan membaca file hanya di dalam folder kerja. Jangan membuka atau mencari file di luar folder kerja.
2. Tidak ada orang yang bisa ditanya selama pengerjaan. Kalau ada yang belum jelas, ambil keputusan sendiri dan catat alasannya.
3. Setiap selesai satu iterasi (satu langkah kerja yang berarti, termasuk perbaikan), tambahkan entri di bagian "Iterasi agent" pada LOG-EKSPERIMEN.md: nomor iterasi, waktu mulai dan selesai (ambil dari perintah date "+%Y-%m-%d %H:%M"), tujuan, file yang berubah, masalah yang ditemui, dan hasil build/test. Jangan mengubah bagian "Kondisi" dan "Catatan peneliti".
4. Commit setiap iterasi ke git (branch main) dengan pesan yang jelas dalam bahasa Indonesia, diakhiri baris kosong lalu baris: Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>. Jangan push dan jangan membuat repo GitHub; peneliti yang melakukannya.
5. Jangan commit node_modules atau dist.
6. Jika menjalankan dev server, pakai port 5182 dan matikan sebelum selesai. Jika memakai browser untuk memeriksa tampilan, buka tab sendiri dan jangan menutup tab lain.
7. Perintah yang lama (misalnya npm install) boleh dijalankan di background.

Selesai ketika kamu menilai aplikasi sudah memenuhi dokumen. Pesan terakhirmu berisi: ringkasan yang dibangun, perintah untuk menjalankan, hasil build dan test terakhir, serta hal yang belum selesai.
```

### Jeda karena batas pemakaian

Agent berhenti sekitar 2026-11-20 22:12 WIB karena batas pemakaian API (HTTP 429). Hal yang sama terjadi pada Eksperimen A dan B pada waktu yang sama. Agent dilanjutkan 2026-11-21 02:22 WIB dengan pesan yang sama untuk A dan B:

```text
Lanjutkan pekerjaanmu dari titik terakhir. Pengerjaan sempat terhenti sekitar 22:12 WIB karena batas pemakaian API, bukan karena kesalahanmu. Aturan eksperimen tetap sama. Periksa keadaan folder (git status dan LOG-EKSPERIMEN.md) dulu, lalu lanjutkan sampai selesai.
```

Jeda ini tidak dihitung sebagai waktu pengembangan dan tidak dihitung sebagai revisi.

### Selesai dan verifikasi peneliti

Agent menyatakan selesai pukul 02:36 WIB (2026-11-21). Waktu kerja aktif agent sekitar 25 menit (22:01 sampai 22:12, lalu 02:22 sampai 02:36), tanpa menghitung jeda batas pemakaian. Jumlah prompt revisi dari peneliti sampai titik ini: 0. Agent mencatat 5 iterasi tercatat di bagian Iterasi agent.

Verifikasi ulang oleh peneliti di mesin yang sama, 2026-11-21: `npm ci` berhasil, `npm test` 65 dari 65 test lolos (2 file test), `npm run build` berhasil tanpa error.

### Catatan histori commit

Atas permintaan pemilik repo (21 November 2026), baris "Co-Authored-By" yang diminta di aturan nomor 4 dihapus dari semua pesan commit, sehingga commit hanya tercatat atas nama pemilik repo. Isi file, urutan, dan waktu commit tidak berubah. Pemakaian AI coding agent tetap tercatat di log ini.

### Evaluasi independen

21 November 2026, 02.38 sampai 02.50 WIB, setelah deploy ke GitHub Pages. Agent evaluator terpisah menguji situs A dan B dengan checklist yang sama berdasarkan PRD. Hasil: kriteria penerimaan PRD A 11/11 dan B 11/11, tanpa butir Fail. Skor total A 30 dari 31 dan B 30,5 dari 31. Detail ada di `EVALUASI.md`. Karena tidak ada kriteria PRD yang gagal, peneliti tidak mengirim prompt revisi, sehingga jumlah revisi tetap 0.

### Prompt revisi 1

Waktu dikirim: 2026-11-23 08:34 WIB. Pemilik repo menilai tampilan demo belum mirip AutoAudit asli. Peneliti mengukur tampilan AutoAudit asli (CRM Pages, kartu versi, Saved Prompt, Edit Saved Prompt) dan menuliskannya di `ACUAN-TAMPILAN.md`, tanpa data client. File acuan dan prompt di bawah identik untuk Eksperimen A dan B. Prompt ini dihitung sebagai revisi pertama.

```text
Revisi 1 dari peneliti. Pemilik produk menilai tampilan aplikasi belum mirip AutoAudit asli. Baca ACUAN-TAMPILAN.md di folder kerja, lalu ubah tampilan aplikasi supaya mengikuti acuan itu. Fitur, alur, validasi, dan teks pesan yang sudah ada tetap dipertahankan; yang berubah hanya tampilan dan tata letak. Jika acuan bertentangan dengan dokumen lain di folder kerja soal warna, tipografi, atau tata letak, ikuti acuan, perbarui dokumen tersebut supaya konsisten, dan catat alasannya.

Aturan eksperimen tetap sama, dengan dua perubahan:
1. Jangan menambahkan baris Co-Authored-By di pesan commit.
2. Catat pekerjaan ini sebagai iterasi baru di LOG-EKSPERIMEN.md dengan judul yang diawali "Revisi 1".

Sebelum selesai, pastikan npm test dan npm run build lolos, lalu periksa tampilan di browser pada lebar 360, 768, dan 1280 px. Pesan terakhirmu berisi: ringkasan perubahan, hasil build dan test, serta bagian yang belum sesuai acuan.
```

### Jeda revisi 1 (dihentikan peneliti)

Agent B mengerjakan revisi 1 mulai 2026-11-23 08:34 WIB dan dihentikan peneliti sekitar 09:06 WIB atas permintaan pemilik repo, sebelum revisi selesai dan sebelum commit. Perubahan setengah jadi tetap ada di folder kerja. Folder repo kemudian dipindah ke `College Thing/Rekayasa Interaksi/ws12_vibecode`. Agent dilanjutkan 2026-12-05 09:00 WIB dengan pesan:

```text
Lanjutkan Revisi 1 dari titik terakhir. Pengerjaan dihentikan peneliti pada 23 November sekitar 09:06 WIB atas permintaan pemilik repo, bukan karena kesalahanmu. Perubahan setengah jadi masih ada di folder kerja (cek git status dan git diff). Folder kerja sekarang pindah ke /Users/macbookpro/College Thing/Rekayasa Interaksi/ws12_vibecode/autoaudit-ws12-prd-skill; bekerja hanya di folder itu. Prompt dan aturan Revisi 1 tetap sama, termasuk tanpa baris Co-Authored-By dan port 5182.
```

Jeda ini tidak dihitung sebagai waktu pengembangan dan tidak dihitung sebagai revisi baru.

### Revisi 1 selesai dan perubahan warna primary oleh peneliti

Agent B menyelesaikan revisi 1 pada 2026-12-05 09:05 WIB (commit "Revisi 1: tampilan mengikuti ACUAN-TAMPILAN AutoAudit"). Waktu kerja revisi sekitar 37 menit: 32 menit pada 23 November (08:34 sampai 09:06) dan 5 menit pada 5 Desember (09:00 sampai 09:05). Tanpa diminta, agent sudah memakai #2C5BBF untuk teks dan latar tombol karena PRD NFR-06 mewajibkan kontras WCAG AA, dan menyisakan #3A7BF0 untuk elemen non-teks.

2026-12-05: atas keputusan pemilik produk, sisa pemakaian #3A7BF0 diganti #2C5BBF oleh peneliti, sama dengan Eksperimen A dan tidak dihitung sebagai prompt revisi. Yang berubah: empat token di `src/styles/tokens.css`, tabel warna dan catatan kontras di `DESIGN-SYSTEM.md`, catatan peneliti di `DECISIONS.md`, dan tabel warna di `ACUAN-TAMPILAN.md`.

Verifikasi peneliti, 2026-12-05: `npm test` dan `npm run build` dijalankan ulang setelah perubahan warna (hasil di commit ini).

### Evaluasi independen setelah revisi 1

2026-12-05, 09.05 sampai 09.21 WIB, setelah revisi 1 dan penggantian warna di-deploy. Evaluator yang sama menguji situs A dan B dengan checklist yang sama ditambah 8 butir kemiripan dengan AutoAudit. Hasil: kriteria penerimaan PRD A 11/11 dan B 11/11, kemiripan A 8/8 dan B 8/8, tanpa butir Fail. Skor total A 37,5 dari 39 dan B 38 dari 39. Detail ada di `EVALUASI-REVISI1.md`. Tidak ada prompt revisi lanjutan, sehingga jumlah revisi berhenti di 1 untuk kedua eksperimen.

## Iterasi agent

Bagian ini ditulis agent setiap selesai satu iterasi: waktu, tujuan, file yang berubah, masalah, dan hasil build/test.

### Iterasi 1: Analisis dokumen dan setup proyek

- Mulai: 2026-11-20 22:02
- Selesai: 2026-11-20 22:05
- Tujuan: membaca AGENTS.md, PRD, UX-SPEC, DESIGN-SYSTEM, INTERACTION-SPEC, ACCEPTANCE-CRITERIA; menulis rencana, konflik, dan keputusan di DECISIONS.md; menyiapkan Vite + React 18 + TypeScript strict + Vitest.
- File berubah: DECISIONS.md, package.json, package-lock.json, tsconfig.json, vite.config.ts, index.html, src/main.tsx, src/tests/setup.ts
- Masalah: tipe @types/diff tidak memuat opsi `timeout`, jadi batas kinerja diff memakai `maxEditLength` (dicatat D-14). Script build memakai `tsc --noEmit && vite build` karena hanya ada satu tsconfig.
- Hasil build/test: `npm run build` berhasil. Belum ada test.

### Iterasi 2: Model data, data contoh, penyimpanan, dan logika murni

- Mulai: 2026-11-20 22:05
- Selesai: 2026-11-20 22:07
- Tujuan: menulis model data (INTERACTION-SPEC 11.2), data contoh (11.3), baca/tulis localStorage dengan try/catch, aksi murni (upload, simpan prompt, kembalikan revisi), selector, validasi, format, diff, dan teks pesan, beserta unit test.
- File berubah: src/types/index.ts, src/store/{seed,storage,actions,selectors}.ts, src/utils/{format,validation,diff,messages}.ts, src/tests/logic.test.ts
- Masalah: perlu memastikan diff 500 KB tetap cepat untuk file yang sangat berbeda; dipakai `maxEditLength` dengan fallback semua baris ditandai (D-14). Test kinerja lulus. Pemeriksaan tsc pertama gagal karena narrowing tipe snapshot di test; diperbaiki dengan helper bertipe sebelum commit di-amend.
- Hasil build/test: `npx tsc --noEmit` tanpa error; `vitest run` 32 test lulus.

### Iterasi 3: Token desain, layout, komponen, halaman, dan modal

- Mulai: 2026-11-20 22:08 (terhenti 22:12 karena batas pemakaian API, dilanjutkan 2026-11-21 02:23)
- Selesai: 2026-11-21 02:28
- Tujuan: menulis token DESIGN-SYSTEM sebagai CSS custom properties, layout (sidebar, header, drawer di bawah 1024px), komponen dasar (Button, StatusBadge, Modal dengan focus trap, Toast dengan aria-live, EmptyState, DataTable), PAGE-01 s.d. PAGE-05, MODAL-01 s.d. MODAL-04, HashRouter, dan context penyimpanan.
- File berubah: src/App.tsx, src/main.tsx, src/styles/{tokens,global}.css, src/store/StoreContext.tsx, src/utils/file.ts, src/components/{common,layout,crm,prompts,history}/*, src/pages/*
- Masalah: (1) tombol menu dan tutup drawer tampil di desktop karena aturan `.btn` menimpa `display:none`; diperbaiki dengan selector lebih spesifik. (2) Modal di dalam sidebar ber-transform akan terkurung di drawer; Modal dirender lewat portal ke body. (3) Fokus tidak kembali ke tombol Upload bila fokus hilang saat dialog file; tombol Upload difokuskan ulang saat file dipilih. (4) `.claude/launch.json` diminta di luar folder kerja, jadi dev server dijalankan manual di port 5182. Diperiksa di browser: Upload v4 Published dengan " V4 " + Enter, pengembalian revisi #1 v4 lewat MODAL-02, Esc menutup modal dan fokus kembali, isi `<script>` tampil sebagai teks tanpa alert, drawer dan modal di 360px, tabel prompt jadi kartu, tanpa scroll horizontal di 360/768/1024px.
- Hasil build/test: `npm run build` berhasil; `npm test` 32 test lulus (test UI ditulis di iterasi berikutnya).

### Iterasi 4: Test alur UI sesuai ACCEPTANCE-CRITERIA

- Mulai: 2026-11-21 02:28
- Selesai: 2026-11-21 02:30
- Tujuan: menulis test otomatis Testing Library untuk alur Upload (ringkasan, batal, Esc, konfirmasi, validasi file, file sama, MODAL-02), simpan prompt (validasi, toast audit, tidak ada perubahan, gagal tulis), riwayat (daftar, isi, perbandingan, pengembalian prompt/Draft/Published, isi script sebagai teks, nomor revisi per objek), data contoh, data rusak, navigasi, dan atur ulang.
- File berubah: src/tests/flows.test.tsx, src/components/common/Modal.tsx, src/components/crm/{VersionCard,UploadSummaryModal,PublishedConfirmModal}.tsx, src/pages/CrmPageDetailPage.tsx
- Masalah: test AC-035 menemukan fokus kembali ke input file tersembunyi, bukan ke tombol Upload, karena urutan fokus saat memilih file tidak bisa diandalkan. Modal kini menerima tujuan fokus eksplisit (`returnFocusTo`) dan alur Upload mengirim tombol Upload. Satu test salah selector (nama CRM Page tampil di dua kolom) diperbaiki.
- Hasil build/test: `npm run build` berhasil; `npm test` 65 test lulus (2 file). Tidak ada hex di luar tokens.css, tidak ada innerHTML/dangerouslySetInnerHTML/iframe.

### Iterasi 5: Validasi di browser, perbaikan tampilan ponsel, dan laporan

- Mulai: 2026-11-21 02:31
- Selesai: 2026-11-21 02:36
- Tujuan: memeriksa kriteria manual di browser (simpan prompt dengan keyboard, data tetap setelah reload, simulasi subpath GitHub Pages, sapuan responsif 360/768/1280 px untuk semua halaman dan modal), memperbaiki temuan, lalu menulis TEST-REPORT.md dan COMPLETION-REPORT.md serta keputusan tambahan di DECISIONS.md.
- File berubah: src/components/common/Modal.tsx, src/styles/global.css, DECISIONS.md, TEST-REPORT.md, COMPLETION-REPORT.md
- Masalah: di 360px fokus awal MODAL-02 menggulung kotak peringatan keluar layar dan "(Published)" terpotong per huruf; diperbaiki dengan `focus({ preventScroll: true })` dan kolom label tabel ringkasan lebih sempit di ponsel. Screenshot panel browser kadang tertinggal satu langkah, jadi bukti utama diambil lewat pengukuran DOM. AC-039 dan AC-040 ditandai Blocked karena butuh deploy GitHub Pages oleh peneliti (simulasi subpath lokal berhasil). Dev server dan server statis di port 5182 sudah dimatikan.
- Hasil build/test: `npm test` 65 test lulus; `npm run build` berhasil. Sapuan responsif 39 pemeriksaan tanpa masalah. TEST-REPORT: 42 Pass, 0 Fail, 2 Blocked, 0 Not Tested.

### Revisi 1: Tampilan mengikuti ACUAN-TAMPILAN.md

- Mulai: 2026-11-23 08:34 (dihentikan peneliti sekitar 09:06, dilanjutkan 2026-12-05 09:00 di folder baru `College Thing/Rekayasa Interaksi/ws12_vibecode`)
- Selesai: 2026-12-05 09:05
- Tujuan: mengubah tampilan dan tata letak agar mirip AutoAudit asli sesuai ACUAN-TAMPILAN.md (font Instrument Sans, token warna, sidebar bergrup, top bar dengan select "Companies" dan pill profil, tabel CRM Pages, kartu versi gaya Manage HTML, kartu Saved Prompt, Edit Saved Prompt dua kolom, riwayat, modal, toast) tanpa mengubah fitur, alur, validasi, dan teks pesan; memperbarui dokumen yang bertentangan dan mencatat alasannya.
- File berubah: index.html, src/styles/{tokens,global}.css, src/components/layout/{Page (baru, menggantikan PageHeader),Layout,Sidebar}.tsx, src/components/common/{Button,Modal,StatusBadge}.tsx, src/components/crm/{VersionCard,UploadSummaryModal}.tsx, src/components/prompts/{PromptForm,UsagePanel}.tsx, src/pages/{CrmPagesPage,CrmPageDetailPage,PromptsPage,PromptEditPage,HistoryPage,NotFound}.tsx, src/tests/flows.test.tsx, DESIGN-SYSTEM.md (v1.1), UX-SPEC.md (v1.1), INTERACTION-SPEC.md (v1.1), ACCEPTANCE-CRITERIA.md (v1.1), DECISIONS.md, TEST-REPORT.md, COMPLETION-REPORT.md
- Masalah: (1) teks putih di atas biru acuan #3A7BF0 hanya 3,98:1, di bawah WCAG AA yang diwajibkan PRD NFR-06; teks dan latar tombol memakai #2C5BBF (primary-strong acuan), #3A7BF0 untuk ikon/garis/fokus (DECISIONS R1-K8). (2) Di 1280px input nama prompt terpotong bila sebaris dengan tiga tombol; kolom kiri dijadikan 270px dan penghitung dipindah ke bawah input. (3) Tombol X modal mengubah urutan Tab; fokus awal tetap di Batal dan test AC-035 diperbarui. (4) 12 test gagal setelah markup berubah (label "Companies", kartu prompt, bintang wajib di label, metadata `dl`); selector test diperbarui tanpa mengubah isi yang diuji. (5) Top bar 81,5px; padding dirapatkan menjadi 73,5px. (6) Thumbnail kartu versi memenuhi layar di 360px; dikecilkan menjadi 72 x 56px. Pengerjaan sempat dihentikan peneliti dan folder dipindah; keadaan diperiksa ulang dengan git status/diff, test, dan build sebelum dilanjutkan. Dev server port 5182 sudah dimatikan.
- Hasil build/test: `npm test` 65/65 lulus; `npm run build` berhasil. Browser 360/768/1280px: 39 pemeriksaan tanpa scroll horizontal, modal tidak meluap, tidak ada teks berkontras rendah, font Instrument Sans termuat.
