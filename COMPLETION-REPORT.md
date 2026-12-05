# COMPLETION-REPORT.md

Proyek: Pengaman Perubahan Prompt dan Dashboard AutoAudit (aplikasi web tiruan, Eksperimen B)
Tanggal: 21 November 2026

## Revisi 1: tampilan mengikuti ACUAN-TAMPILAN.md

Tanggal: 23 November 2026 (dihentikan peneliti 09:06) dan dilanjutkan 5 Desember 2026.

Yang berubah (hanya tampilan dan tata letak):
- Font Instrument Sans dan token warna/ukuran dari acuan di `src/styles/tokens.css`; `src/styles/global.css` ditulis ulang.
- Kerangka AutoAudit: sidebar 247px dengan logo "AutoAudit" + "Tiruan untuk Worksheet 12", grup "Company" dan "Active Agent", item aktif bergaris biru di tepi kanan; top bar putih dengan panah kembali, judul, select "Companies" (pemilih client pindah ke sini), dan pill profil "RP / Raka / System Implementor". Komponen baru `src/components/layout/Page.tsx` menggantikan `PageHeader.tsx`.
- CRM Pages: tabel PAGE / VERSIONS / UPDATED / AKSI dengan chip ID dan tombol "Kelola Versi".
- Detail CRM Page: kartu versi gaya "Manage HTML" (thumbnail, pill bertitik, metadata "Ukuran : … Diubah : … Oleh : …", panel aksi abu di kanan, garis hijau untuk versi Published).
- Saved Prompt: kartu dengan kotak ikon berwarna, pill "Active", cuplikan dua baris, metadata berikon, tombol Edit (gelap) dan Riwayat.
- Edit Saved Prompt: satu kartu dua kolom (info + panel audit di kiri, nama besar + Batal/Riwayat/Simpan Perubahan + textarea 480px di kanan).
- Riwayat: kartu revisi dengan garis kiri biru, tab bergaya pill, warna diff dari acuan.
- Modal radius 16px dengan kepala dan tombol X; kotak peringatan merah muda; keterangan riwayat MODAL-01 dalam kotak "Catatan"; toast kartu putih berbayang.
- Dokumen diperbarui agar konsisten: DESIGN-SYSTEM.md v1.1, UX-SPEC.md v1.1, INTERACTION-SPEC.md v1.1, ACCEPTANCE-CRITERIA.md v1.1 (AC-013, AC-036, AC-038). Alasan di DECISIONS.md bagian "Revisi 1".

Yang tidak berubah: fitur, alur, validasi, teks pesan toast/error, model data, dan penyimpanan.

Bagian yang belum sama persis dengan acuan:
- Teks dan latar tombol biru memakai `#2C5BBF` (primary-strong dari acuan), bukan `#3A7BF0`, karena teks putih di atas `#3A7BF0` hanya 3,98:1 dan PRD NFR-06 mewajibkan WCAG AA. `#3A7BF0` tetap dipakai untuk ikon, garis aktif, dan fokus.
- Kolom kiri Edit Saved Prompt 270px (acuan sekitar 300px) dan penghitung nama ditaruh di kanan bawah input, agar nama dan tiga tombol muat satu baris di 1280px. Nama yang panjang tetap terpotong di dalam input (bisa digulir).
- Breadcrumb kecil tetap ada di area konten (tidak ada di acuan) karena AC-032 mengujinya.
- Teks pemakaian di kartu prompt tetap "Dipakai oleh: 2 audit" sesuai spesifikasi, bukan contoh acuan "Dipakai 2 Continuous Audit".
- Pill status memuat titik dan ikon (acuan hanya mewajibkan titik) agar AC-037 tetap terpenuhi.
- Input pencarian tidak dibuat (acuan menyebutnya opsional dan tidak ada fungsi pencarian).
- Tampilan acuan diukur di desktop; tata letak ponsel (top bar dua baris, thumbnail 72 x 56px, panel aksi di bawah kartu) adalah keputusan agent.

Hasil: `npm test` 65/65 lulus, `npm run build` berhasil, pemeriksaan browser 360/768/1280px tanpa scroll horizontal dan tanpa teks berkontras rendah.

## Implementation summary

### Fitur yang selesai

1. **Daftar CRM Page dan kartu versi** (PAGE-01, PAGE-02): daftar per client dengan jumlah versi, versi Published, dan waktu ubah terakhir; kartu versi urut dari nomor terbesar dengan badge ikon + teks, nama file, ukuran, waktu dan pengubah, tombol Upload dan Riwayat.
2. **Upload dengan validasi dan ringkasan**: file dibaca dengan FileReader, divalidasi (.html/.htm, tidak kosong, maks 512.000 byte) sebelum modal apa pun terbuka; isi yang sama persis ditolak dengan toast info; MODAL-01 untuk Draft/Archived; isi hanya berubah di handler tombol konfirmasi; satu konfirmasi = satu revisi "Diunggah".
3. **Konfirmasi tegas versi Published** (MODAL-02): peringatan danger yang menyebut versi dan client, tabel ringkasan, input "Ketik vN untuk melanjutkan" (spasi tepi diabaikan, huruf besar/kecil tidak dibedakan, Enter hanya jalan bila cocok), tombol Danger. Dipakai untuk Upload dan pengembalian revisi pada versi Published.
4. **Saved Prompt** (PAGE-03, PAGE-04): tabel dengan kolom "Dipakai oleh" yang dihitung dari `ContinuousAudit.promptId`; tabel menjadi kartu di ponsel; form ubah dengan validasi per field, penghitung karakter, fokus ke field salah pertama; panel "Dipakai oleh Continuous Audit" (di samping form di desktop, di atas form di ponsel); toast sesudah simpan menyebut jumlah, nama, jadwal, dan "(nonaktif)"; toast "Tidak ada perubahan untuk disimpan."
5. **Riwayat, perbandingan, pengembalian** (PAGE-05): daftar revisi terbaru di atas dengan label "Isi saat ini", tab "Isi revisi" dan "Bandingkan dengan isi saat ini" (diff per baris dengan prefix +/- dan warna, ringkasan jumlah baris), MODAL-03 untuk prompt/Draft/Archived, revisi baru "Dikembalikan dari revisi #n", tombol nonaktif "Ini isi saat ini". Isi file selalu dirender sebagai teks.
6. **Data dan penyimpanan**: semua data di satu kunci `autoaudit-ws12:v1` dengan `schemaVersion: 1`, termasuk client terpilih; tulis sekali per aksi dengan try/catch (gagal tulis -> toast error, layar dan data lama tetap, modal tetap terbuka); layar data rusak dengan tombol atur ulang; MODAL-04 atur ulang data contoh.
7. **Navigasi dan tata letak**: HashRouter dengan rute UX-SPEC 3.1, rute tak dikenal ke `#/crm-pages`, empty state "Data tidak ditemukan..." dengan "Kembali ke daftar", breadcrumb, pemilih client yang membawa ke daftar menu aktif, sidebar 240px di desktop dan drawer di bawah 1024px (tutup lewat overlay, Esc, atau memilih menu).
8. **Aksesibilitas**: modal `role="dialog"` + `aria-modal` + `aria-labelledby`, fokus terkunci, Esc menutup, fokus kembali ke pemicu; toast di region `aria-live` (assertive untuk error); error field terhubung lewat `aria-describedby`; target sentuh 40px.

### Komponen yang dibuat

- common: `Button`, `StatusBadge`, `Modal`, `Toast` (provider + hook), `EmptyState`, `DataTable`, `useSingleSubmit`
- layout: `Layout` (drawer), `Sidebar`, `Page` (top bar, pemilih client "Companies", breadcrumb), `ResetDataModal` (MODAL-04)
- crm: `VersionCard`, `SummaryTable`, `UploadSummaryModal` (MODAL-01), `PublishedConfirmModal` (MODAL-02)
- prompts: `PromptForm`, `UsagePanel`
- history: `RevisionList`, `RevisionDetail`, `DiffView`, `RestoreModal` (MODAL-03)

### Struktur proyek

```
src/
├── App.tsx, main.tsx
├── components/{common,layout,crm,prompts,history}/
├── pages/        CrmPagesPage, CrmPageDetailPage, PromptsPage, PromptEditPage, HistoryPage, NotFound
├── store/        seed.ts, storage.ts, actions.ts (fungsi murni), selectors.ts, StoreContext.tsx
├── utils/        validation.ts, format.ts, diff.ts, messages.ts, file.ts
├── types/        index.ts (model INTERACTION-SPEC 11.2)
├── styles/       tokens.css (satu-satunya tempat warna), global.css
└── tests/        logic.test.ts, flows.test.tsx, setup.ts
```

Dokumen pendamping: `DECISIONS.md` (rencana, 3 konflik dokumen, 20 keputusan), `TEST-REPORT.md` (hasil per kriteria), `LOG-EKSPERIMEN.md` (log iterasi).

### Cara menjalankan

```
npm install
npm run dev      # http://localhost:5182
npm test         # vitest run
npm run build    # tsc --noEmit && vite build -> dist/
npm run preview  # menyajikan dist di port 5182
```

## Acceptance criteria status

| Status | Jumlah |
|---|---|
| Pass | 42 |
| Fail | 0 |
| Blocked | 2 |
| Not Tested | 0 |

Blocked: **AC-040** (Must Have, hosting GitHub Pages) dan **AC-039** (Should Have, waktu muat dari GitHub Pages). Keduanya tidak bisa diuji karena agent dilarang push dan membuat repo; peneliti yang men-deploy. Simulasi subpath dengan server statis lokal berhasil (lihat TEST-REPORT).

Karena AC-040 masih Blocked, aplikasi **belum dinyatakan selesai untuk rilis 1.0** sampai AC-040 diverifikasi di URL GitHub Pages. Semua kriteria Must Have lain lulus dengan bukti.

Hasil terakhir (sesudah Revisi 1): `npm test` 65 test lulus (2 file); `npm run build` berhasil.

## Known issues

### Bug yang diketahui

- Tidak ada bug terbuka yang diketahui pada alur Upload, konfirmasi versi Published, simpan prompt, dan pengembalian revisi.

### Batasan implementasi

- Konsol dev dan test menampilkan peringatan "React Router Future Flag" (v7). Tidak memengaruhi fungsi.
- Drawer ponsel tidak memindahkan fokus ke dalam drawer saat dibuka dan tidak mengunci fokus (tidak diminta spesifikasi; modal tetap mengunci fokus).
- localStorage browser biasanya sekitar 5 MB. Beberapa unggahan 500 KB bisa memenuhi kuota; aplikasi menampilkan toast error dan tidak mengubah data, tetapi tidak menyediakan pembersihan riwayat (revisi tidak boleh dihapus menurut aturan bisnis 4).
- Perbandingan file yang sangat berbeda (lebih dari 2.000 edit) memakai tampilan cadangan: semua baris lama ditandai dihapus dan semua baris baru ditandai ditambah (DECISIONS D-14).
- Membuka URL detail milik client lain tidak mengganti pemilih client (DECISIONS D-10).
- Font Inter tidak dimuat dari jaringan; tampilan memakai Inter bila terpasang, selain itu system-ui (DECISIONS D-11).
- Dialog pemilih file adalah dialog native browser; pengujian keyboard otomatis berhenti di tombol Upload.

## Next steps

1. Peneliti push ke GitHub, aktifkan GitHub Pages, lalu uji AC-040 (buka `#/prompts/P-101` dan muat ulang) dan AC-039 (waktu muat).
2. Uji pengguna dengan skenario UX-SPEC 2.3 (Worksheet 13) untuk memvalidasi success metrics PRD 4.2.
3. Pertimbangkan usulan di DECISIONS.md (sinkronisasi client dari URL detail) bila diperlukan.
