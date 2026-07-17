# Panduan Deployment: Home Server & Cloudflare (Dashboard-Managed)

Panduan ini disesuaikan dengan kondisi server Debian Anda yang **sudah menggunakan Nginx untuk beberapa website lain** dan menggunakan **Cloudflare Tunnel berbasis Dashboard (Zero Trust UI)**.

---

## Daftar Isi
1. [Langkah 1: Jalankan Aplikasi Node.js (PM2)](#langkah-1-jalankan-aplikasi-nodejs-pm2)
2. [Langkah 2: Salin File Statis & Hubungkan Nginx](#langkah-2-salin-file-statis--hubungkan-nginx)
3. [Langkah 3: Konfigurasi di Dashboard Cloudflare Zero Trust](#langkah-3-konfigurasi-di-dashboard-cloudflare-zero-trust)
4. [Langkah 4: Pengujian](#langkah-4-pengujian)

---

## Langkah 1: Jalankan Aplikasi Node.js (PM2)

Aplikasi Anda harus berjalan di background menggunakan PM2 pada port `3002` (seperti yang sudah berjalan di server Anda).

```bash
# Pindah ke direktori project
cd ~/apps/rekaan

# Jalankan aplikasi jika belum (atau restart jika ada perubahan)
pm2 start deployment/ecosystem.config.js
pm2 save
```

---

## Langkah 2: Salin File Statis & Hubungkan Nginx

Karena Anda menghosting beberapa website dengan Nginx, kita tidak boleh menghapus konfigurasi default/website lain. Cukup tambahkan konfigurasi `rekaan` ke daftar aktif.

### 1. Salin File Statis ke Folder `/var/www/rekaan`
Nginx membutuhkan akses langsung ke file HTML/CSS/JS untuk performa yang optimal.
```bash
sudo mkdir -p /var/www/rekaan
# Salin semua file dari folder aplikasi ke /var/www/rekaan
sudo cp -r ~/apps/rekaan/* /var/www/rekaan/
# Berikan hak akses ke www-data (Nginx)
sudo chown -R www-data:www-data /var/www/rekaan
sudo chmod -R 755 /var/www/rekaan
```

### 2. Aktifkan Konfigurasi Nginx untuk Rekaan
Buat symbolic link dari folder `sites-available` ke `sites-enabled` (karena di server Anda tautan ini belum ada):
```bash
sudo ln -s /etc/nginx/sites-available/rekaan /etc/nginx/sites-enabled/
```

### 3. Uji & Reload Nginx
```bash
# Pastikan tidak ada syntax error (termasuk titik koma)
sudo nginx -t

# Jika sukses, reload Nginx agar perubahan aktif tanpa mematikan koneksi website lain
sudo systemctl reload nginx
```

---

## Langkah 3: Konfigurasi di Dashboard Cloudflare Zero Trust

Karena Anda menggunakan Cloudflare Tunnel berbasis Dashboard (seperti yang terlihat pada screenshot halaman *Published application routes* Anda):

1. Buka dashboard **Cloudflare Zero Trust** -> **Networks** -> **Tunnels**.
2. Klik nama Tunnel Anda yang sedang aktif.
3. Klik tab **Public Hostnames** (atau **Published application routes**).
4. Klik tombol biru **"+ Add a published application route"** (atau **"+ Add a public hostname"**).
5. Isi data berikut untuk **Domain Utama**:
   *   **Subdomain**: (kosongkan)
   *   **Domain**: Pilih `rekaan.my.id`
   *   **Path**: `*`
   *   **Service Type**: `HTTP`
   *   **URL**: `127.0.0.1:80`
6. Klik **Save**.
7. *(Opsional)* Ulangi langkah di atas untuk menambahkan subdomain `www`:
   *   **Subdomain**: `www`
   *   **Domain**: Pilih `rekaan.my.id`
   *   **Path**: `*`
   *   **Service Type**: `HTTP`
   *   **URL**: `127.0.0.1:80`
8. Klik **Save**.

*Catatan: Kita mengarahkan ke port `80` karena Nginx berjalan di port 80 untuk memilah domain mana yang diakses (apakah `mysima.my.id`, `sima-unsiq.my.id`, atau `rekaan.my.id`).*

---

## Langkah 4: Pengujian

Buka browser di luar jaringan rumah Anda (misal lewat HP dengan paket data) dan akses:
*   `https://rekaan.my.id`
*   Uji fitur unggah karya untuk memastikan API `/api/` di port `3002` merespons dengan benar melalui Nginx.
