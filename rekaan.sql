-- Database Schema for Rekaan (Pasar Ilustrasi & Aset Grafis)
-- Compatible with MySQL / MariaDB (XAMPP phpMyAdmin)

CREATE DATABASE IF NOT EXISTS `rekaan_db` DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `rekaan_db`;

-- 1. TABLE: users (Menyimpan data akun pengguna/kreator)
CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(50) UNIQUE NOT NULL,
  `email` VARCHAR(100) UNIQUE NOT NULL,
  `password` VARCHAR(255) NOT NULL, -- Menyimpan password (hash)
  `bio` TEXT DEFAULT NULL,
  `avatar_color` VARCHAR(7) DEFAULT '#C1443B',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 2. TABLE: products (Menyimpan data karya/aset ilustrasi)
CREATE TABLE IF NOT EXISTS `products` (
  `id` VARCHAR(100) PRIMARY KEY, -- Kebab-case ID (e.g., 'kota-senja')
  `title` VARCHAR(150) NOT NULL,
  `author_id` INT NOT NULL,
  `price` INT NOT NULL,
  `category` VARCHAR(50) NOT NULL, -- 'ilustrasi', 'aset', 'pattern', 'poster'
  `img` TEXT NOT NULL, -- URL gambar atau Base64 Data URL
  `price_commercial` INT DEFAULT 0,
  `source_file_name` VARCHAR(255) DEFAULT NULL,
  `description` TEXT DEFAULT NULL,
  `tags` TEXT DEFAULT NULL,
  `sales` INT DEFAULT 0,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`author_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 3. TABLE: transactions (Menyimpan riwayat pembelian lisensi aset)
CREATE TABLE IF NOT EXISTS `transactions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `id_transaksi` VARCHAR(20) UNIQUE NOT NULL, -- Kode transaksi unik (e.g., 'TX-123456')
  `product_id` VARCHAR(100) NOT NULL,
  `license_type` VARCHAR(50) NOT NULL, -- 'Personal', 'Komersial'
  `revenue` INT NOT NULL, -- Harga lisensi yang dibayar
  `buyer_id` INT DEFAULT NULL, -- NULL jika dibeli oleh Pembeli Tamu (non-login)
  `buyer_name` VARCHAR(100) NOT NULL, -- 'Pembeli Tamu' atau username pembeli
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`buyer_id`) REFERENCES `users` (`id`) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. TABLE: wishlists (Menyimpan daftar keinginan karya oleh kreator/user)
CREATE TABLE IF NOT EXISTS `wishlists` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `user_id` INT NOT NULL,
  `product_id` VARCHAR(100) NOT NULL,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  UNIQUE KEY `user_product_unique` (`user_id`, `product_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;


-- ========================================================
-- DATA SEEDING (Data Awal / Sampel bawaan)
-- ========================================================

-- Seed data pengguna (Kreator bawaan)
INSERT INTO `users` (`id`, `username`, `email`, `password`, `bio`, `avatar_color`) VALUES
(1, 'Ayu Larasati', 'ayu.larasati@rekaan.com', '123456', 'Desainer ilustrasi bertema alam dan seni abstrak.', '#C1443B'),
(2, 'Rangga Adi', 'rangga.adi@rekaan.com', '123456', 'Ilustrator 3D dan pembuat maskot brand visual.', '#2A6F97'),
(3, 'Sinta Wijaya', 'sinta.wijaya@rekaan.com', '123456', 'Kreator tekstil dan seamless pattern retro.', '#40916C'),
(4, 'Farhan Ilyas', 'farhan.ilyas@rekaan.com', '123456', 'Seniman editorial poster & visual branding.', '#F7B731'),
(5, 'Dian Pratama', 'dian.pratama@rekaan.com', '123456', 'UI Designer dan pembuat paket ikon antarmuka digital.', '#3A86C8'),
(6, 'Budi Santoso', 'budi.santoso@rekaan.com', '123456', '3D Generalist spesialis model karakter imut & mainan.', '#E28743'),
(7, 'Citra Kirana', 'citra.kirana@rekaan.com', '123456', 'Desainer grafis pecinta gaya seni Memphis era 90-an.', '#D90429'),
(8, 'Gede Artha', 'gede.artha@rekaan.com', '123456', 'Seniman lokal Bali yang suka menggambar poster travel retro.', '#7209B7'),
(9, 'Lina Marlina', 'lina.marlina@rekaan.com', '123456', 'Ilustrator 2D fokus pada karakter wajah dan profil tim.', '#4CC9F0'),
(10, 'Hendra Wijaya', 'hendra.wijaya@rekaan.com', '123456', 'Kolektor piringan hitam yang menuangkan hobi musik ke poster kolase.', '#2B2D42');

-- Seed data karya (10 produk statis awal)
INSERT INTO `products` (`id`, `title`, `author_id`, `price`, `category`, `img`, `price_commercial`, `source_file_name`, `description`, `tags`, `sales`) VALUES
('kota-senja', 'Kota Senja', 1, 85000, 'ilustrasi', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><defs><linearGradient id=\'g\' x1=\'0%\' y1=\'0%\' x2=\'0%\' y2=\'100%\'><stop offset=\'0%\' stop-color=\'%23FF5E62\'/><stop offset=\'50%\' stop-color=\'%23FF9966\'/><stop offset=\'100%\' stop-color=\'%23FFD97D\'/></linearGradient></defs><rect width=\'800\' height=\'600\' fill=\'url(%23g)\'/><circle cx=\'400\' cy=\'350\' r=\'150\' fill=\'%23FFF\' opacity=\'0.9\'/><path d=\'M 0 500 L 150 350 L 300 450 L 500 300 L 680 480 L 800 400 L 800 600 L 0 600 Z\' fill=\'%23231F1B\'/><path d=\'M 100 600 L 250 420 L 400 500 L 600 380 L 800 550 L 800 600 Z\' fill=\'%233D352E\' opacity=\'0.8\'/></svg>', 170000, 'kota_senja_vector.ai', 'Ilustrasi digital abstrak bertema senja di perkotaan yang indah. Sangat cocok digunakan untuk cover artikel atau dicetak sebagai wall art.', 'senja, kota, abstrak, vector', 8),
('si-kumis', 'Si Kumis Penjaga Toko', 2, 120000, 'ilustrasi', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%23F4A261\'/><circle cx=\'400\' cy=\'260\' r=\'140\' fill=\'%23E9C46A\'/><circle cx=\'350\' cy=\'220\' r=\'15\' fill=\'%23231F1B\'/><circle cx=\'450\' cy=\'220\' r=\'15\' fill=\'%23231F1B\'/><path d=\'M 330 300 Q 400 350 470 300 C 500 270 520 330 480 330 Q 400 360 320 330 C 280 330 300 270 330 300 Z\' fill=\'%23231F1B\'/><rect x=\'385\' y=\'340\' width=\'30\' height=\'40\' fill=\'%23FFF\' rx=\'5\'/><circle cx=\'400\' cy=\'260\' r=\'160\' fill=\'none\' stroke=\'%23231F1B\' stroke-width=\'12\'/></svg>', 250000, 'si_kumis_3d_render.obj', 'Karakter 3D paman berkumis ramah penjaga toko. Format transparan siap pakai untuk kebutuhan UI/UX atau maskot brand.', '3d, karakter, kumis, maskot', 12),
('motif-daun', 'Motif Daun Kopi', 3, 60000, 'pattern', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%23E76F51\'/><path d=\'M 100 100 Q 150 50 200 100 Q 150 150 100 100 Z M 100 100 L 200 100 M 130 80 L 150 100 M 160 80 L 180 100 M 130 120 L 150 100 M 160 120 L 180 100\' fill=\'%23F4A261\' stroke=\'%23231F1B\' stroke-width=\'4\'/><path d=\'M 500 150 Q 550 100 600 150 Q 550 200 500 150 Z M 500 150 L 600 150 M 530 130 L 550 150 M 560 130 L 580 150 M 530 170 L 550 150 M 560 170 L 580 150\' fill=\'%23F4A261\' stroke=\'%23231F1B\' stroke-width=\'4\'/><path d=\'M 300 400 Q 350 350 400 400 Q 350 450 300 400 Z M 300 400 L 400 400 M 330 380 L 350 400 M 360 380 L 380 400 M 330 420 L 350 400 M 360 420 L 380 400\' fill=\'%23F4A261\' stroke=\'%23231F1B\' stroke-width=\'4\'/><path d=\'M 700 450 Q 750 400 800 450 Q 750 500 700 450 Z\' fill=\'%23F4A261\' stroke=\'%23231F1B\' stroke-width=\'4\'/></svg>', 120000, 'seamless_pattern_kopi.eps', 'Seamless pattern (pola berulang) daun kopi estetik dengan warna earth-tone. Sempurna untuk desain kemasan produk atau tekstil.', 'pattern, seamless, kopi, daun', 6),
('suara-pesisir', 'Suara Pesisir', 4, 150000, 'poster', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%232A9D8F\'/><circle cx=\'650\' cy=\'150\' r=\'80\' fill=\'%23E76F51\'/><path d=\'M 0 450 C 150 400 250 500 400 450 C 550 400 650 500 800 450 L 800 600 L 0 600 Z\' fill=\'%23264653\'/><path d=\'M 0 500 C 100 470 200 530 350 500 C 500 470 600 530 800 500 L 800 600 L 0 600 Z\' fill=\'%231D3557\' opacity=\'0.6\'/><path d=\'M 200 200 Q 230 180 260 200 Q 290 180 320 200\' fill=\'none\' stroke=\'%23FFF\' stroke-width=\'6\' stroke-linecap='round'/></svg>', 300000, 'poster_suara_pesisir.psd', 'Poster editorial bergaya kolase dengan tema maritim dan pesisir pantai. Resolusi tinggi siap cetak ukuran A3.', 'poster, kolase, pesisir, laut', 5),
('ikon-retro-neon', 'Paket Ikon Retro Neon', 5, 45000, 'aset', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%231D1A39\'/><path d=\'M 100 100 L 700 100 L 700 500 L 100 500 Z\' fill=\'none\' stroke=\'%23FF007F\' stroke-width=\'6\'/><path d=\'M 100 200 L 700 200 M 100 300 L 700 300 M 100 400 L 700 400 M 200 100 L 200 500 M 300 100 L 300 500 M 400 100 L 400 500 M 500 100 L 500 500 M 600 100 L 600 500\' stroke=\'%23390099\' stroke-width=\'2\'/><circle cx=\'400\' cy=\'300\' r=\'80\' fill=\'none\' stroke=\'%2300F0FF\' stroke-width=\'8\'/><polygon points=\'400,260 440,330 360,330\' fill=\'none\' stroke=\'%23FF007F\' stroke-width=\'8\'/></svg>', 90000, 'neon_retro_icons.zip', 'Set ikon bergaya retro neon tahun 80-an yang sangat cocok untuk desain UI bertema cyberpunk atau retro gaming. Berisi 50+ ikon format SVG dan PNG.', 'neon, retro, cyberpunk, ikon, aset', 14),
('kucing-lucu-3d', 'Koleksi Kucing Lucu 3D', 6, 95000, 'ilustrasi', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%23F8AD9D\'/><circle cx=\'400\' cy=\'320\' r=\'140\' fill=\'%23FFF\'/><polygon points=\'280,220 340,220 290,140\' fill=\'%23FFF' stroke=\'%23F4978E\' stroke-width=\'8\'/><polygon points=\'520,220 460,220 510,140\' fill=\'%23FFF\' stroke=\'%23F4978E\' stroke-width=\'8\'/><circle cx=\'340\' cy=\'300\' r=\'16\' fill=\'%23231F1B\'/><circle cx=\'460\' cy=\'300\' r=\'16\' fill=\'%23231F1B\'/><ellipse cx=\'400\' cy=\'340\' rx=\'14\' ry=\'8\' fill=\'%23F4978E\'/><path d=\'M 330 340 L 260 330 M 330 360 L 250 360 M 470 340 L 540 330 M 470 360 L 550 360\' stroke=\'%23231F1B\' stroke-width=\'4\'/></svg>', 190000, '3d_cats_collection.zip', 'Paket aset karakter kucing 3D lucu dalam berbagai pose ramah. Sangat pas untuk proyek aplikasi mobile, website anak-anak, atau maskot media sosial.', 'kucing, 3d, lucu, maskot, ilustrasi', 10),
('pattern-retro-memphis', 'Motif Retro Memphis 90s', 7, 75000, 'pattern', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%23F2A65A\'/><circle cx=\'200\' cy=\'180\' r=\'60\' fill=\'%23F582A8\' stroke=\'%23231F1B\' stroke-width=\'6\'/><rect x=\'450\' y=\'100\' width=\'120\' height=\'120\' fill=\'%233AB795\' stroke=\'%23231F1B\' stroke-width=\'6\' transform=\'rotate(15 510 160)\'/><path d=\'M 150 450 L 200 400 L 250 450 L 300 400 L 350 450\' fill=\'none\' stroke=\'%23231F1B\' stroke-width=\'8\' stroke-linecap=\'round\'/><circle cx=\'550\' cy=\'450\' r=\'40\' fill=\'%23FFF\' stroke=\'%23231F1B\' stroke-width=\'6\'/></svg>', 150000, 'memphis_retro_90s.eps', 'Pola berulang (seamless pattern) memphis retro ala tahun 90-an dengan warna pastel cerah. Menghadirkan kesan ceria dan energik pada kemasan produk.', 'pattern, memphis, retro, pastel, seamless', 9),
('poster-wisata-bali', 'Poster Wisata Estetik Bali', 8, 130000, 'poster', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%23E76F51\'/><circle cx=\'400\' cy=\'300\' r=\'180\' fill=\'%23F4A261\'/><path d=\'M 150 600 Q 120 400 250 350 Q 300 420 200 600 Z\' fill=\'%23264653\'/><path d=\'M 650 600 Q 680 350 550 300 Q 500 400 600 600 Z\' fill=\'%23264653\'/><path d=\'M 230 380 Q 150 250 50 300 M 230 380 Q 300 250 400 320\' fill=\'none\' stroke=\'%23264653\' stroke-width=\'8\' stroke-linecap=\'round\'/></svg>', 260000, 'bali_travel_poster.pdf', 'Poster perjalanan retro bergaya art-deco bertema keindahan pantai di Bali. Format siap cetak resolusi tinggi hingga ukuran A2.', 'poster, bali, wisata, retro, travel', 7),
('avatar-kreatif', 'Avatar Karakter Kreatif', 9, 55000, 'aset', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><circle cx=\'280\' cy=\'300\' r=\'100\' fill=\'%23A8DADC\'/><path d=\'M 180 450 C 180 380 230 380 280 380 C 330 380 380 380 380 450 Z\' fill=\'%231D3557\'/><circle cx=\'520\' cy=\'300\' r=\'100\' fill=\'%23F1FAEE\'/><path d=\'M 420 450 C 420 380 470 380 520 380 C 570 380 620 380 620 450 Z\' fill=\'%23E63946\'/></svg>', 110000, 'creative_avatars_pack.zip', 'Bundel 30 avatar karakter ilustrasi kreatif untuk tim atau profil pengguna website. Format siap pakai format SVG, AI, dan Figma.', 'avatar, ikon, ilustrasi, profil, aset', 11),
('poster-musik-jazz', 'Pamflet Konser Jazz Klasik', 10, 110000, 'poster', 'data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'600\' viewBox=\'0 0 800 600\'><rect width=\'800\' height=\'600\' fill=\'%231A1A1A\'/><path d=\'M 350 450 A 60 60 0 1 1 470 450 L 490 200 A 30 30 0 0 0 430 200\' fill=\'none\' stroke=\'%23E9C46A\' stroke-width=\'12\' stroke-linecap=\'round\'/><circle cx=\'480\' cy=\'220\' r=\'20\' fill=\'%23E76F51\'/><circle cx=\'250\' cy=\'180\' r=\'15\' fill=\'%23F4A261\'/><path d=\'M 270 180 Q 300 150 330 180\' fill=\'none\' stroke=\'%23F4A261\' stroke-width=\'4\'/><text x=\'400\' y=\'540\' font-family=\'Space Grotesk\', sans-serif font-size=\'36\' fill=\'%23FFF\' font-weight=\'700\' text-anchor=\'middle\'>JAZZ NIGHT</text></svg>', 220000, 'classic_jazz_poster.psd', 'Poster editorial retro bergaya kolase kertas bertema konser musik jazz klasik. Desain berkelas dengan nuansa warna monokrom hangat.', 'poster, musik, jazz, konser, klasik', 4);

-- Seed data transaksi pembelian sampel
INSERT INTO `transactions` (`id_transaksi`, `product_id`, `license_type`, `revenue`, `buyer_id`, `buyer_name`) VALUES
('TX-891230', 'kota-senja', 'Personal', 85000, 2, 'Rangga Adi'),
('TX-349821', 'si-kumis', 'Komersial', 250000, NULL, 'Pembeli Tamu'),
('TX-781290', 'motif-daun', 'Personal', 60000, 4, 'Farhan Ilyas'),
('TX-129084', 'suara-pesisir', 'Komersial', 300000, NULL, 'Pembeli Tamu'),
('TX-901238', 'ikon-retro-neon', 'Personal', 45000, 6, 'Budi Santoso'),
('TX-829031', 'kucing-lucu-3d', 'Komersial', 190000, NULL, 'Pembeli Tamu'),
('TX-743209', 'pattern-retro-memphis', 'Personal', 75000, 9, 'Lina Marlina'),
('TX-329810', 'poster-wisata-bali', 'Personal', 130000, 10, 'Hendra Wijaya');
