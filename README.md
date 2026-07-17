# Rekaan — Pasar Ilustrasi & Aset Grafis

Landing page untuk platform jual-beli ilustrasi dan aset grafis.

## Struktur folder

```
rekaan-project/
├── index.html          → Halaman utama
├── css/
│   └── style.css        → Semua styling
├── js/
│   └── main.js           → Interaksi halaman (masih dasar, siap dikembangkan)
└── assets/
    └── images/            → Taruh gambar/logo lokal di sini
```

## Cara menjalankan

1. Buka folder ini di VS Code.
2. Install extension **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.
4. Halaman akan terbuka otomatis di browser dan refresh tiap kali file disimpan.

## Yang bisa dikembangkan selanjutnya

- Ganti gambar placeholder di `assets/images/` dengan aset asli, lalu update path `src` di `index.html`.
- Tambah halaman baru, misalnya `detail-karya.html` atau `profil-kreator.html`.
- Hubungkan tombol "Mulai jual karya" dan "Masuk" ke sistem autentikasi/backend.
- Tambah fungsi filter kategori dan pencarian di `js/main.js`.

## Palet warna (untuk referensi saat mengembangkan)

| Nama         | Hex       | Kegunaan                  |
|--------------|-----------|---------------------------|
| Paper        | `#EDE7DC` | Background utama          |
| Paper 2      | `#E4DCCB` | Background sekunder       |
| Ink          | `#231F1B` | Teks utama, tombol solid  |
| Ink Soft     | `#4A433B` | Teks paragraf             |
| Graphite     | `#8B8478` | Teks sekunder/caption     |
| Pencil Red   | `#C1443B` | Aksen (hover, garis, dll) |
| Highlight    | `#E8B84B` | Badge harga, tag          |
| Card BG      | `#FBF8F1` | Background kartu           |

## Tipografi

- **Display**: `Caveat` (judul, angka besar)
- **Body**: `Space Grotesk` (teks umum, tombol, label)
