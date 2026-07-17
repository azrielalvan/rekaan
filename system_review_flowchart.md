# Dokumen Review Sistem & Flowchart — Rekaan

Dokumen ini berisi hasil review menyeluruh terhadap sistem web **Rekaan** (Pasar Ilustrasi & Aset Grafis) serta visualisasi flowchart untuk setiap alur (flow) sistem menggunakan diagram Mermaid.

---

## 1. Ringkasan Sistem (System Overview)

**Rekaan** adalah platform marketplace berbasis web statis (HTML/CSS/JS) yang dirancang untuk mempertemukan kreator visual (ilustrator, desainer grafis) dengan pembeli aset. 

*   **Teknologi Utama**: HTML5, Vanilla CSS (desain kustom dengan variabel warna seperti Paper `#EDE7DC`, Ink `#231F1B`, dll.), Vanilla JavaScript, dan Web Storage (`localStorage`).
*   **Penyimpanan Data (State Management)**: Menggunakan `localStorage` browser untuk menyimpan data karya yang diunggah oleh pengguna (`databaseRekaan`) dan mendeteksi pengguna aktif (`userAktif`).
*   **Struktur Proyek**:
    *   [index.html](file:///c:/xampp/htdocs/rekaan-project%20(1)/index.html): Halaman beranda, galeri produk dengan filter kategori, testimoni, dan bagian CTA.
    *   [login.html](file:///c:/xampp/htdocs/rekaan-project%20(1)/login.html): Halaman masuk/daftar dengan fungsi toggle tampilan dinamis.
    *   [detail.html](file:///c:/xampp/htdocs/rekaan-project%20(1)/detail.html): Halaman detail produk yang menggabungkan produk statis (hardcoded) dan produk dinamis (`localStorage`).
    *   [checkout.html](file:///c:/xampp/htdocs/rekaan-project%20(1)/checkout.html): Halaman pembayaran yang menghitung harga lisensi ditambah biaya layanan statis.
    *   [dashboard.html](file:///c:/xampp/htdocs/rekaan-project%20(1)/dashboard.html): Dasbor kreator dengan menu tab Ringkasan, Karya Saya, dan Form Upload Karya Baru.
    *   [js/main.js](file:///c:/xampp/htdocs/rekaan-project%20(1)/js/main.js): Script interaksi global (efek scroll bayangan header).
    *   [css/style.css](file:///c:/xampp/htdocs/rekaan-project%20(1)/css/style.css): Berisi seluruh aturan visual (styling) platform.

---

## 2. Review Kode & Temuan Penting (Code Review & Key Findings)

Setelah melakukan inspeksi mendalam pada kode sumber, ditemukan beberapa kendala integritas sistem yang perlu diperhatikan (beberapa di antaranya merupakan bug operasional):

### 1. Fungsi `prosesMasuk(event)` Belum Didefinisikan
> [!WARNING]
> Di [login.html:L187](file:///c:/xampp/htdocs/rekaan-project%20(1)/login.html#L187), form login menggunakan atribut `onsubmit="prosesMasuk(event)"`. Namun, fungsi `prosesMasuk` ini **tidak didefinisikan** di dalam tag `<script>` halaman tersebut maupun di file [main.js](file:///c:/xampp/htdocs/rekaan-project%20(1)/js/main.js). Akibatnya, menekan tombol "Masuk" atau "Daftar" akan memicu error JavaScript (`ReferenceError: prosesMasuk is not defined`) dan menghalangi proses pengalihan halaman ke dashboard secara natural.

### 2. Validasi Sesi Invalid di Halaman Checkout untuk Produk Statis
> [!IMPORTANT]
> Di [checkout.html:L189-L201](file:///c:/xampp/htdocs/rekaan-project%20(1)/checkout.html#L189-L201), fungsi `muatCheckout()` hanya memetakan item yang ada di `localStorage.getItem('databaseRekaan')` ke dalam objek `databaseHarga`. Halaman ini **tidak menyertakan 4 produk statis bawaan** (`kota-senja`, `si-kumis`, `motif-daun`, `suara-pesisir`) seperti yang ada di `detail.html`.
> 
> **Dampaknya**: Jika pembeli mencoba membeli produk statis bawaan dari beranda (misal: "Si Kumis Penjaga Toko"), halaman checkout akan menampilkan pesan **"Sesi Invalid"** karena ID produk tersebut tidak ditemukan di dalam `databaseHarga`.

### 3. Data Tabel "Karya Saya" di Dashboard Masih Statis
> [!NOTE]
> Pada halaman [dashboard.html:L256-L284](file:///c:/xampp/htdocs/rekaan-project%20(1)/dashboard.html#L256-L284), tabel daftar karya kreator ditulis secara statis (hardcoded) di HTML. Walaupun fungsi `handleUpload(event)` berhasil menyimpan karya baru ke `localStorage` (`databaseRekaan`), karya baru tersebut tidak akan muncul secara otomatis di tabel "Karya Saya" karena tabel belum dikonfigurasi untuk membaca data secara dinamis dari `localStorage`.

---

## 3. Flowchart Sistem (System Flowcharts)

Bagian ini memvisualisasikan seluruh alur sistem Rekaan menggunakan diagram Mermaid.

### A. Peta Navigasi Aplikasi (Application Navigation Map)
Diagram ini menggambarkan struktur hubungan dan navigasi antar file halaman pada proyek Rekaan.

```mermaid
graph TD
    %% Nodes
    Index["Landing Page (index.html)"]
    Detail["Detail Karya (detail.html)"]
    Login["Masuk / Daftar (login.html)"]
    Checkout["Checkout (checkout.html)"]
    Dashboard["Dashboard Kreator (dashboard.html)"]
    Success["Pembayaran Sukses (checkout.html - state)"]

    %% Flow/Connections
    Index -->|1. Pilih Karya / Klik Card| Detail
    Index -->|2. Klik Masuk / Mulai Jual Karya| Login
    
    Login -->|3. Kirim Form (Proses Autentikasi)*| Dashboard
    Login -->|Kembali / Klik Logo| Index
    
    Detail -->|4. Klik Beli Lisensi| Checkout
    Detail -->|Kembali ke Beranda| Index
    
    Checkout -->|5. Klik Bayar Sekarang| Success
    Checkout -->|Batal & Kembali| Index
    
    Success -->|Kembali ke Beranda| Index
    
    Dashboard -->|6. Klik Keluar (Logout)| Index

    %% Styling / Classes
    style Index fill:#EDE7DC,stroke:#231F1B,stroke-width:2px;
    style Detail fill:#FBF8F1,stroke:#231F1B,stroke-width:2px;
    style Login fill:#FBF8F1,stroke:#231F1B,stroke-width:2px;
    style Checkout fill:#FBF8F1,stroke:#231F1B,stroke-width:2px;
    style Dashboard fill:#faf9f6,stroke:#231F1B,stroke-width:2px;
    style Success fill:#e6f7ed,stroke:#1f9254,stroke-width:2px;
```

---

### B. Alur Pengalaman Pembeli (Buyer Journey Flowchart)
Diagram ini menjelaskan langkah demi langkah yang dialami pengguna saat menjelajah karya hingga menyelesaikan transaksi pembelian lisensi aset.

```mermaid
flowchart TD
    Start([Mulai]) --> Land[Buka Halaman Utama: index.html]
    Land --> Browse[Telusuri Galeri & Filter Kategori]
    Browse --> ClickCard[Klik Kartu Karya Aset]
    
    ClickCard --> DetailPage[Buka detail.html?id=ID]
    DetailPage --> LoadDetail{Muat Informasi Produk}
    
    LoadDetail -->|ID Tidak Valid / Tidak Ada| ErrorPage[Tampilkan 'Karya Tidak Ditemukan']
    ErrorPage --> BackHome[Klik Kembali ke Beranda] --> Land
    
    LoadDetail -->|ID Valid| CheckUser{Apakah userAktif == Author Karya?}
    
    CheckUser -->|Ya| OwnAsset[Ubah tombol menjadi 'Edit Karyamu']
    OwnAsset --> ClickEdit[Klik Edit: Aksi mengarah ke '#']
    
    CheckUser -->|Tidak / Pengunjung Tamu| GuestAsset[Tampilkan tombol 'Beli Lisensi Karya']
    GuestAsset --> ClickBuy[Klik Beli Lisensi Karya]
    
    ClickBuy --> CheckoutPage[Buka checkout.html?id=ID]
    CheckoutPage --> FetchPrice{Apakah ID terdaftar di databaseHarga?}
    
    FetchPrice -->|Tidak / Produk Bawaan Statis*| InvalidSession[Tampilkan pesan 'Sesi Invalid']
    InvalidSession --> BackHome
    
    FetchPrice -->|Ya / Produk Hasil Upload| RenderCheckout[Tampilkan Ringkasan Harga & Biaya Layanan Rp2.500]
    
    RenderCheckout --> ChoosePay[Pilih Metode Bayar: QRIS atau Transfer BCA]
    ChoosePay --> ClickPay[Klik Bayar Sekarang]
    ClickPay --> ShowSuccess[Tampilkan Layar Sukses 'Pembayaran Berhasil!']
    ShowSuccess --> ClickDone[Klik Kembali ke Beranda] --> Land
```

---

### C. Alur Pengalaman Kreator (Creator Journey Flowchart)
Diagram ini menunjukkan proses pendaftaran/masuk akun kreator, mengelola dashboard, dan mengunggah karya baru ke etalase.

```mermaid
flowchart TD
    Start([Mulai]) --> Land[Buka Halaman Utama: index.html]
    Land --> ClickAuth[Klik 'Masuk' atau 'Mulai jual karya']
    
    ClickAuth --> AuthPage[Buka login.html]
    AuthPage --> DetectParam{Deteksi Parameter URL ?mode=register}
    
    DetectParam -->|Ada| ShowRegister[Otomatis aktifkan form Daftar]
    DetectParam -->|Tidak Ada| ShowLogin[Default: Aktifkan form Masuk]
    
    ShowRegister --> FillRegister[Isi Nama, Email, Password] --> SubmitAuth
    ShowLogin --> FillLogin[Isi Email, Password] --> SubmitAuth
    
    SubmitAuth[Kirim Form] --> SubmitTrigger{Picu onsubmit='prosesMasuk'}
    SubmitTrigger -->|Fungsi prosesMasuk Belum Ada*| ErrorBug[JavaScript Error: prosesMasuk is not defined]
    SubmitTrigger -->|Bila Diperbaiki / Akses Langsung| DashPage[Buka dashboard.html]
    
    DashPage --> DashboardActive{Pilih Tab Navigasi Sidebar}
    
    DashboardActive -->|Tab: Ringkasan| Tab1[Tampilkan Total Pendapatan, Aset Terjual, Pengunjung]
    
    DashboardActive -->|Tab: Karya Saya| Tab2[Tampilkan Tabel Daftar Karya - Masih Statis]
    
    DashboardActive -->|Tab: Upload Karya| Tab3[Buka Form Upload Karya]
    
    Tab3 --> FillUpload[Isi Judul, Kategori, Harga, dan Deskripsi]
    FillUpload --> SubmitUpload[Klik Pajang di Etalase]
    
    SubmitUpload --> RunHandleUpload[Jalankan fungsi handleUpload]
    RunHandleUpload --> ProcessID[Buat ID Kebab-case dari Judul]
    RunHandleUpload --> BuildObj[Bentuk Objek Karya baru dengan Author 'Azriel Alvan']
    RunHandleUpload --> SaveLocal[Tambahkan ke databaseRekaan di localStorage]
    RunHandleUpload --> AlertUser[Tampilkan Alert Berhasil & Reset Form]
    AlertUser --> AutoSwitch[Otomatis berpindah ke Tab Karya Saya]
    
    DashPage --> ClickLogout[Klik Keluar] --> Land
```

---

### D. Alur Data & State (Data Lifecycle & Storage Flow)
Diagram ini menunjukkan bagaimana data ditulis dan dibaca pada ruang penyimpanan lokal browser (`localStorage`) antara halaman dashboard, detail, dan checkout.

```mermaid
graph TD
    subgraph Browser Storage (localStorage)
        db[(databaseRekaan)]
        user[(userAktif)]
    end

    subgraph Halaman Dashboard (dashboard.html)
        Form[Form Upload Karya] -->|1. handleUpload| AddToDB[Menambahkan objek baru ke Array]
        AddToDB -->|2. Simpan| db
    end

    subgraph Halaman Detail (detail.html)
        db -->|3. Ambil data lokal| MergeDB[Merge dengan databaseProduk Statis]
        MergeDB -->|4. Render di UI| UI[Informasi Judul, Harga, Deskripsi, Gambar]
        user -.->|5. Cek kecocokan author| CheckUser[Jika sama, ubah tombol Beli jadi Edit]
    end

    subgraph Halaman Checkout (checkout.html)
        db -->|6. Ambil data lokal| GetPrice[Hitung total bayar: Harga + Rp2.500]
        GetPrice -->|7. Tampilkan rincian| PayScreen[Rincian Pembayaran]
    end
    
    style db fill:#e5b558,stroke:#231F1B,stroke-width:1px;
    style user fill:#e5b558,stroke:#231F1B,stroke-width:1px;
```
