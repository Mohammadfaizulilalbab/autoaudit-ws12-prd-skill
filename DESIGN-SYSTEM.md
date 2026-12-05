# Design System

Project: Pengaman Perubahan Prompt dan Dashboard AutoAudit
Version: 1.1 (Revisi 1)
Status: Siap dipakai eksperimen
Reference: PRD.md v1.0, UX-SPEC.md v1.1, ACUAN-TAMPILAN.md v1.0

> Revisi 1 (23 November 2026): warna, tipografi, kerangka halaman, dan gaya komponen diganti mengikuti ACUAN-TAMPILAN.md, yang diukur dari AutoAudit asli. Bila ada perbedaan, ACUAN-TAMPILAN.md yang berlaku. Alasan setiap penyesuaian dicatat di DECISIONS.md bagian "Revisi 1".

## 1. Design direction

### 1.1 Design concept

Meniru tampilan AutoAudit asli: alat kerja admin yang terang, sidebar abu sangat muda, top bar putih, kartu putih bergaris tipis, dan aksen biru AutoAudit. Warna kuat hanya untuk status, aksi utama, dan aksi berbahaya, sehingga peringatan versi Published tetap menonjol.

### 1.2 Design principles

1. Clarity: setiap angka, status, dan nama file terbaca tanpa hover.
2. Consistency: komponen yang sama dipakai untuk hal yang sama di semua halaman.
3. Familiarity: bentuk, warna, dan istilah mengikuti AutoAudit asli.
4. Accessibility: kontras WCAG AA, status selalu disertai teks (dan ikon untuk status versi).

## 2. Color system

### 2.1 Warna dasar (ACUAN-TAMPILAN 2.2)

| Token | Hex | Usage |
|---|---|---|
| bg-page | #F9FAFB | Latar halaman dan sidebar |
| surface | #FFFFFF | Kartu, tabel, modal, top bar, input |
| border-card | #E5E7EB | Garis kartu, wadah tabel, garis bawah top bar |
| border-input | #D1D5DB | Input, select, tombol outline besar |
| border-soft | #E2E8F0 | Pill status, tombol kecil di kartu versi, kartu versi |
| text-strong | #111827 | Judul halaman, judul kartu, header tabel |
| text-body | #374151 | Teks tombol outline, teks umum |
| text-muted | #4B5563 | Menu tidak aktif, label grup sidebar |
| text-meta | #475569 | Metadata kecil, pill netral |
| primary | #2C5BBF | Ikon aktif, garis menu aktif, cincin fokus, ikon file |
| primary-strong | #2C5BBF | Latar tombol utama (dengan bayangan rgba(38,96,190,0.6) 0 8px 15px -5px), teks menu aktif, tautan, nama CRM Page |
| nav-active-bg | #F8FBFF | Latar menu aktif dan revisi terpilih, dengan bayangan rgba(44,91,191,0.08) 0 4px 10px |
| dark | #111827 | Tombol Edit dan Simpan Perubahan |
| danger | #DC2626 | Tombol Batal di form prompt dan aksi berbahaya |
| panel | #F3F4F6 | Panel aksi kartu versi, header tabel, wadah tab |

Catatan kontras: teks putih di atas #3A7BF0 (biru asli AutoAudit) hanya 3,98:1, di bawah WCAG AA 4,5:1. Pada Revisi 1 agent memakai primary-strong #2C5BBF (6,26:1) untuk teks dan latar tombol, dan #3A7BF0 untuk elemen non-teks (DECISIONS R1-3). Pada 5 Desember 2026 pemilik produk memutuskan semua pemakaian #3A7BF0 diganti #2C5BBF.

### 2.2 Pill status (ACUAN-TAMPILAN 2.3)

| Status | Latar | Garis | Teks | Titik |
|---|---|---|---|---|
| Published, Aktif, Active | #ECFDF5 | #A7F3D0 | #047857 | #10B981 |
| Draft, Archived, Nonaktif | #F8FAFC | #E2E8F0 | #475569 | #94A3B8 |

Draft dan Archived dibedakan dengan teks dan ikon (pencil, archive). Published memakai ikon radio. Warna tidak pernah menjadi satu-satunya penanda.

### 2.3 Warna keterangan

| Token | Hex | Usage |
|---|---|---|
| alert-bg / alert-border / alert-text | #FEF2F2 / #FECACA / #991B1B | Kotak peringatan versi Published |
| info-bg / info-border | #EFF6FF / #DBEAFE | Keterangan panel pemakaian audit |
| notes-bg / notes-border / notes-label | #FFFDF7 / #FDE68A / #B45309 | Kotak "Catatan" bergaya NOTES AutoAudit |
| avatar-bg / avatar-text | #FEF3C7 / #92400E | Lingkaran inisial profil |
| icon-box (merah, biru, kuning, hijau, ungu, gelap) | #EF4444, #2C5BBF, #D97706, #059669, #7C3AED, #111827 | Kotak ikon kartu Saved Prompt |

### 2.4 Diff colors (ACUAN-TAMPILAN 4.5)

| Jenis baris | Text | Background | Prefix |
|---|---|---|---|
| Ditambah | #047857 | #ECFDF5 | `+` |
| Dihapus | #B91C1C | #FEF2F2 | `-` |
| Sama | #475569 | transparan | spasi |

## 3. Typography system

### 3.1 Font family

- UI: Instrument Sans (Google Fonts, bobot 400, 500, 600, 700), fallback system-ui, -apple-system, "Segoe UI", sans-serif.
- Kode dan isi file: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace.

### 3.2 Typography scale

| Pemakaian | Size | Weight |
|---|---|---|
| Judul top bar (h1) | 18px | 700 |
| Judul detail CRM Page, judul modal (h2) | 20px | 700 |
| Judul kartu Saved Prompt | 18px | 700 |
| Input nama prompt | 20px | 700 |
| Item menu sidebar | 16px | 400 (aktif 600) |
| Label grup sidebar, label field | 14px / 15px | 600 / 700 |
| Body, tombol | 14px | 400 / 600 (tombol utama 500) |
| Nomor versi di kartu | 14px | 600 |
| Metadata, pill, header tabel, tombol kecil | 12px | 400 / 600 / 700 |
| Label "Companies", chip ID | 11px | 600 / mono |
| Mono (isi prompt, isi file, diff) | 13 sampai 14px | 400 |

Line height: heading 1.3, body 1.5, mono 1.6.

## 4. Spacing system

Gunakan kelipatan 4px (space-1 4px sampai space-8 32px). Padding konten halaman 24px 32px (desktop), 24px (tablet), 16px (ponsel).

## 5. Layout system

### 5.1 Main layout (ACUAN-TAMPILAN 3)

- Sidebar kiri 247px, latar bg-page, garis kanan border-card. Atas: logo teks "AutoAudit" dan keterangan 12px "Tiruan untuk Worksheet 12". Menu dikelompokkan: grup "Company" (CRM Pages) dan grup "Active Agent" (Saved Prompt). Bawah, dipisah garis: aksi "Atur ulang data contoh".
- Item menu aktif: latar nav-active-bg, teks primary-strong 600, radius 8px, bayangan halus, dan garis vertikal 2px primary di tepi kanan sidebar.
- Top bar putih, tinggi minimal 70px, garis bawah border-card, padding horizontal 32px: tombol menu (di bawah 1024px), panah kembali (halaman dalam), judul halaman, select "Companies" (pemilih client) dengan label 11px, dan pill profil (inisial "RP", "Raka", "System Implementor") di kanan.
- Breadcrumb kecil 13px tetap ada di awal area konten halaman dalam.
- PAGE-04: satu kartu putih dua kolom (kiri sekitar 270 sampai 300px untuk info dan panel audit, kanan untuk form) dipisah garis vertikal. PAGE-05: grid 1fr dan 2fr.

### 5.2 Responsive breakpoints

| Breakpoint | Width | Layout |
|---|---|---|
| Mobile | < 640px | Satu kolom, sidebar jadi drawer, select "Companies" pindah ke baris kedua top bar, profil hanya inisial |
| Tablet | 640 sampai 1023px | Sidebar drawer, PAGE-04/05 dua kolom mulai 768px |
| Desktop | ≥ 1024px | Sidebar tetap, grid dua kolom |
| Wide desktop | ≥ 1440px | Sama dengan desktop, konten maks 1200px |

## 6. Component design specifications

### 6.1 Buttons

| Variant | Tampilan | Dipakai untuk |
|---|---|---|
| Primary | Latar primary-strong, teks putih 500, bayangan biru | Ganti file, Kembalikan revisi #n (MODAL-03) |
| Secondary (outline) | Latar surface, garis border-input, teks text-body | Batal di modal, Riwayat, Upload, Kelola Versi, Kembali ke daftar |
| Dark | Latar dark, teks putih | Edit (kartu prompt), Simpan Perubahan |
| Danger | Latar danger, teks putih | Ganti versi tayang, Kembalikan pada versi Published, Atur ulang, Batal di form Edit Saved Prompt |
| Small (sm) | Tinggi 30px, padding 6px 8px, font 12px 600, garis border-soft, ikon 14px | Upload dan Riwayat di kartu versi, Kelola Versi di tabel |

Ukuran tombol besar: tinggi 38px, padding 8px 16px, radius 8px, font 14px 600. Tombol nonaktif opacity 0.5 dan cursor not-allowed. Fokus keyboard: outline 2px primary offset 2px.

### 6.2 Input fields

- Input dan select: tinggi 38px, garis border-input, radius 8px, font 14px. Fokus: garis primary dan cincin 3px biru transparan.
- Input nama prompt: 20px 700, tanpa garis sampai hover/fokus, penghitung karakter "n/120" selalu tampil di kanan bawah.
- Textarea isi prompt: putih, garis border-card, radius 8px, padding 16px, tinggi minimal 480px (360px di ponsel), font mono 14px, penghitung karakter di kanan bawah.
- Label field 15px 700 dengan bintang merah untuk field wajib. Error: garis danger dan pesan 13px danger dengan ikon alert-circle di bawah field.

### 6.3 Cards

- Kartu: latar surface, garis border-card, radius 12px.
- Kartu versi (ACUAN 4.2): garis border-soft; bagian kiri padding 16px berisi thumbnail 160 x 100px (72 x 56px di ponsel) dengan ikon file-code, nomor versi 14px 600 #1E293B, pill status, nama file, dan baris metadata 12px "Ukuran : … Diubah : … Oleh : …" (label tipis, nilai tebal); bagian kanan panel aksi latar panel, lebar 224px, tombol kecil grid dua kolom (di bawah 768px panel pindah ke bawah). Versi Published diberi garis kiri 3px hijau.
- Kartu Saved Prompt (ACUAN 4.3): padding 20px 24px; kiri kotak ikon 48 x 48px berwarna dan pill "Active"; tengah nama company, judul 18px 700, ID, cuplikan isi dua baris, metadata 12px berikon (Diubah, Oleh, Dipakai oleh); kanan tombol Edit (dark) dan Riwayat (outline) bertumpuk lebar 115px.
- Kotak "Catatan" bergaya NOTES dipakai untuk keterangan riwayat di MODAL-01.

### 6.4 Status badge (pill)

Radius 9999px, padding 2px 10px, garis 1px, font 12px 600, titik bulat 6px di kiri teks, warna sesuai bagian 2.2. Pill status versi juga memuat ikon Lucide 12px.

### 6.5 Navigation

- Item menu tinggi sekitar 35px, padding 7px 16px 7px 10px, radius 8px, ikon 20px garis tipis (stroke 1.5), teks 16px text-muted.
- Pemilih client: select native di top bar dengan label kecil "Companies".

### 6.6 Modal (ACUAN 4.6)

- Lebar maksimum 560px, radius 16px, overlay gelap 45%.
- Kepala: judul h2 20px 700 dan tombol tutup X di kanan, garis bawah border-card. Isi padding 24px. Baris tombol di kanan bawah (Batal di kiri tombol utama); di ponsel tombol bertumpuk dengan tombol utama di atas.
- Modal ringkasan memakai tabel tiga kolom (label, "File sekarang", "File baru") dengan header latar panel.
- MODAL-02 menambah kotak peringatan latar #FEF2F2, garis #FECACA, teks #991B1B, ikon alert-triangle, lalu input "Ketik v4 untuk melanjutkan".

### 6.7 Toast notification

- Kartu putih radius 12px, garis border-card, bayangan halus, ikon berwarna sesuai jenis (hijau, merah, biru).
- Posisi kanan atas pada desktop, atas tengah pada ponsel.
- Tampil 5 detik untuk success dan info. Toast error tetap tampil sampai ditutup.

### 6.8 Table (PAGE-01)

- Wadah putih radius 12px, garis border-card, padding 4px.
- Header latar panel, teks 12px 700 huruf kapital warna text-strong, padding 12px 16px. Kolom: PAGE, VERSIONS, UPDATED, AKSI.
- Sel padding 16px. Kolom PAGE: ikon dokumen primary, nama CRM Page tebal primary-strong, nama company kecil dan chip "ID …" mono 11px.
- Seluruh baris bisa diklik. Pada ponsel tabel berubah menjadi kartu dengan label kolom.

### 6.9 Diff view

- Blok mono dengan latar surface, garis border-card, radius 8px, scroll horizontal di dalam blok bila baris panjang (halaman tetap tanpa scroll horizontal).
- Setiap baris diberi prefix dan warna sesuai bagian 2.4. Ringkasan di atas blok: "N baris ditambah, M baris dihapus".

### 6.10 Usage panel

- Kartu kecil bergaris border-card di kolom kiri PAGE-04 dengan judul "Dipakai oleh Continuous Audit" dan jumlah audit di kanan judul.
- Setiap audit: nama (600), jadwal (12px), pill Aktif (hijau) atau Nonaktif (netral).
- Keterangan di bawah daftar berlatar info-bg.

## 7. Revision list component

- Daftar vertikal kartu kecil (radius 12px, garis border-card), setiap item berisi "Revisi #n", waktu (format 20 Nov 2026, 14.05), pengubah, dan jenis aksi.
- Item terpilih memakai latar nav-active-bg, garis kiri 3px primary, dan bayangan halus.
- Revisi terbaru diberi pill kecil "Isi saat ini".
- Panel detail memakai tab bergaya pill (wadah latar panel, tab terpilih putih).

## 8. Iconography

Gunakan Lucide Icons (paket lucide-react). Ukuran 20px standar, 16px di tombol besar, 14px di tombol kecil, 12px di pill dan metadata.

| Aksi atau objek | Ikon |
|---|---|
| CRM Pages | layout-dashboard |
| Saved Prompt | bookmark |
| Upload | upload |
| Riwayat | history |
| Kembalikan | rotate-ccw |
| Peringatan versi Published | triangle-alert |
| File dashboard | file-code, file-text |
| Edit | pencil |
| Simpan Perubahan | save |
| Kembali | arrow-left |
| Berhasil | circle-check |
| Error | circle-alert |
| Tutup | x |
| Menu mobile | menu |
| Atur ulang data | refresh-ccw |

## 9. Design tokens

Semua nilai warna di bagian 2 ditulis sebagai CSS custom properties di `src/styles/tokens.css` dan dipakai di seluruh komponen. Radius: sm 4px (chip ID), md 8px (tombol, input), lg 12px (kartu, tabel, toast), xl 16px (modal), full 9999px (pill).

## 10. Accessibility guidelines

1. Kontras teks minimal 4.5:1 untuk teks normal (alasan primary-strong di bagian 2.1).
2. Semua elemen interaktif bisa dijangkau dengan Tab dan punya fokus yang terlihat.
3. Modal memakai role="dialog", aria-modal="true", judul terhubung lewat aria-labelledby, fokus terkunci di dalam modal (termasuk tombol X), Esc menutup modal, dan fokus kembali ke tombol pemicu.
4. Toast diumumkan lewat aria-live (polite untuk success, assertive untuk error).
5. Badge dan diff tidak hanya mengandalkan warna.
6. Input punya label yang terlihat, dan pesan error terhubung lewat aria-describedby.
7. Target sentuh minimal 30 x 30px untuk tombol kecil kartu versi (ukuran AutoAudit), 38px untuk tombol besar; keduanya di atas batas WCAG 2.2 AA 24 x 24px.

## 11. Design consistency rules

1. Pakai token, jangan nilai warna atau jarak acak.
2. Jangan menambah warna baru tanpa dasar di ACUAN-TAMPILAN.md.
3. Gaya Danger hanya untuk aksi yang mengubah versi Published, menghapus data contoh, dan tombol Batal di form Edit Saved Prompt (gaya AutoAudit).
4. Satu halaman atau modal punya paling banyak satu tombol simpan/konfirmasi utama pada satu waktu. Tombol Edit di setiap kartu Saved Prompt adalah navigasi, bukan aksi simpan.
5. Teks tombol memakai kata kerja yang menyebut akibatnya ("Ganti file", "Ganti versi tayang", "Kembalikan revisi #3").
6. Semua layout mengikuti breakpoint bagian 5.2.

End of DESIGN-SYSTEM v1.1
