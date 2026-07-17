const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Enable CORS and JSON parsing with a large limit for base64 images
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Serve uploads folder and root directory statically
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.static(__dirname));

const DB_FILE = path.join(__dirname, 'db.json');
const UPLOADS_DIR = path.join(__dirname, 'uploads');

// Ensure uploads directory exists
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

// Initial Data Seeds
const DEFAULT_USERS = [
  { id: 1, username: 'Ayu Larasati', email: 'ayu.larasati@rekaan.com', password: '123456', bio: 'Desainer ilustrasi bertema alam dan seni abstrak.', avatarColor: '#C1443B' },
  { id: 2, username: 'Rangga Adi', email: 'rangga.adi@rekaan.com', password: '123456', bio: 'Ilustrator 3D dan pembuat maskot brand visual.', avatarColor: '#2A6F97' },
  { id: 3, username: 'Sinta Wijaya', email: 'sinta.wijaya@rekaan.com', password: '123456', bio: 'Kreator tekstil dan seamless pattern retro.', avatarColor: '#40916C' },
  { id: 4, username: 'Farhan Ilyas', email: 'farhan.ilyas@rekaan.com', password: '123456', bio: 'Seniman editorial poster & visual branding.', avatarColor: '#F7B731' }
];

const DEFAULT_PRODUCTS = [
  {
    id: "kota-senja",
    title: "Kota Senja",
    author: "Ayu Larasati",
    price: 85000,
    category: "ilustrasi",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><defs><linearGradient id='g' x1='0%' y1='0%' x2='0%' y2='100%'><stop offset='0%' stop-color='%23FF5E62'/><stop offset='50%' stop-color='%23FF9966'/><stop offset='100%' stop-color='%23FFD97D'/></linearGradient></defs><rect width='800' height='600' fill='url(%23g)'/><circle cx='400' cy='350' r='150' fill='%23FFF' opacity='0.9'/><path d='M 0 500 L 150 350 L 300 450 L 500 300 L 680 480 L 800 400 L 800 600 L 0 600 Z' fill='%23231F1B'/><path d='M 100 600 L 250 420 L 400 500 L 600 380 L 800 550 L 800 600 Z' fill='%233D352E' opacity='0.8'/></svg>",
    desc: "Ilustrasi digital abstrak bertema senja di perkotaan yang indah. Sangat cocok digunakan untuk cover artikel atau dicetak sebagai wall art.",
    priceCommercial: 170000,
    sourceFileName: "kota_senja_vector.ai",
    tags: "senja, kota, abstrak, vector",
    sales: 8,
    isDynamic: false
  },
  {
    id: "si-kumis",
    title: "Si Kumis Penjaga Toko",
    author: "Rangga Adi",
    price: 120000,
    category: "ilustrasi",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23F4A261'/><circle cx='400' cy='260' r='140' fill='%23E9C46A'/><circle cx='350' cy='220' r='15' fill='%23231F1B'/><circle cx='450' cy='220' r='15' fill='%23231F1B'/><path d='M 330 300 Q 400 350 470 300 C 500 270 520 330 480 330 Q 400 360 320 330 C 280 330 300 270 330 300 Z' fill='%23231F1B'/><rect x='385' y='340' width='30' height='40' fill='%23FFF' rx='5'/><circle cx='400' cy='260' r='160' fill='none' stroke='%23231F1B' stroke-width='12'/></svg>",
    desc: "Karakter 3D paman berkumis ramah penjaga toko. Format transparan siap pakai untuk kebutuhan UI/UX atau maskot brand.",
    priceCommercial: 250000,
    sourceFileName: "si_kumis_3d_render.obj",
    tags: "3d, karakter, kumis, maskot",
    sales: 12,
    isDynamic: false
  },
  {
    id: "motif-daun",
    title: "Motif Daun Kopi",
    author: "Sinta Wijaya",
    price: 60000,
    category: "pattern",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23E76F51'/><path d='M 100 100 Q 150 50 200 100 Q 150 150 100 100 Z M 100 100 L 200 100 M 130 80 L 150 100 M 160 80 L 180 100 M 130 120 L 150 100 M 160 120 L 180 100' fill='%23F4A261' stroke='%23231F1B' stroke-width='4'/><path d='M 500 150 Q 550 100 600 150 Q 550 200 500 150 Z M 500 150 L 600 150 M 530 130 L 550 150 M 560 130 L 580 150 M 530 170 L 550 150 M 560 170 L 580 150' fill='%23F4A261' stroke='%23231F1B' stroke-width='4'/><path d='M 300 400 Q 350 350 400 400 Q 350 450 300 400 Z M 300 400 L 400 400 M 330 380 L 350 400 M 360 380 L 380 400 M 330 420 L 350 400 M 360 420 L 380 400' fill='%23F4A261' stroke='%23231F1B' stroke-width='4'/><path d='M 700 450 Q 750 400 800 450 Q 750 500 700 450 Z' fill='%23F4A261' stroke='%23231F1B' stroke-width='4'/></svg>",
    desc: "Seamless pattern (pola berulang) daun kopi estetik dengan warna earth-tone. Sempurna untuk desain kemasan produk atau tekstil.",
    priceCommercial: 120000,
    sourceFileName: "seamless_pattern_kopi.eps",
    tags: "pattern, seamless, kopi, daun",
    sales: 6,
    isDynamic: false
  },
  {
    id: "suara-pesisir",
    title: "Suara Pesisir",
    author: "Farhan Ilyas",
    price: 150000,
    category: "poster",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%232A9D8F'/><circle cx='650' cy='150' r='80' fill='%23E76F51'/><path d='M 0 450 C 150 400 250 500 400 450 C 550 400 650 500 800 450 L 800 600 L 0 600 Z' fill='%23264653'/><path d='M 0 500 C 100 470 200 530 350 500 C 500 470 600 530 800 500 L 800 600 L 0 600 Z' fill='%231D3557' opacity='0.6'/><path d='M 200 200 Q 230 180 260 200 Q 290 180 320 200' fill='none' stroke='%23FFF' stroke-width='6' stroke-linecap='round'/></svg>",
    desc: "Poster editorial bergaya kolase dengan tema maritim dan pesisir pantai. Resolusi tinggi siap cetak ukuran A3.",
    priceCommercial: 300000,
    sourceFileName: "poster_suara_pesisir.psd",
    tags: "poster, kolase, pesisir, laut",
    sales: 5,
    isDynamic: false
  },
  {
    id: "ikon-retro-neon",
    title: "Paket Ikon Retro Neon",
    author: "Dian Pratama",
    price: 45000,
    category: "aset",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%231D1A39'/><path d='M 100 100 L 700 100 L 700 500 L 100 500 Z' fill='none' stroke='%23FF007F' stroke-width='6'/><path d='M 100 200 L 700 200 M 100 300 L 700 300 M 100 400 L 700 400 M 200 100 L 200 500 M 300 100 L 300 500 M 400 100 L 400 500 M 500 100 L 500 500 M 600 100 L 600 500' stroke='%23390099' stroke-width='2'/><circle cx='400' cy='300' r='80' fill='none' stroke='%2300F0FF' stroke-width='8'/><polygon points='400,260 440,330 360,330' fill='none' stroke='%23FF007F' stroke-width='8'/></svg>",
    desc: "Set ikon bergaya retro neon tahun 80-an yang sangat cocok untuk desain UI bertema cyberpunk atau retro gaming. Berisi 50+ ikon format SVG dan PNG.",
    priceCommercial: 90000,
    sourceFileName: "neon_retro_icons.zip",
    tags: "neon, retro, cyberpunk, ikon, aset",
    sales: 14,
    isDynamic: false
  },
  {
    id: "kucing-lucu-3d",
    title: "Koleksi Kucing Lucu 3D",
    author: "Budi Santoso",
    price: 95000,
    category: "ilustrasi",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23F8AD9D'/><circle cx='400' cy='320' r='140' fill='%23FFF'/><polygon points='280,220 340,220 290,140' fill='%23FFF' stroke='%23F4978E' stroke-width='8'/><polygon points='520,220 460,220 510,140' fill='%23FFF' stroke='%23F4978E' stroke-width='8'/><circle cx='340' cy='300' r='16' fill='%23231F1B'/><circle cx='460' cy='300' r='16' fill='%23231F1B'/><ellipse cx='400' cy='340' rx='14' ry='8' fill='%23F4978E'/><path d='M 330 340 L 260 330 M 330 360 L 250 360 M 470 340 L 540 330 M 470 360 L 550 360' stroke='%23231F1B' stroke-width='4'/></svg>",
    desc: "Paket aset karakter kucing 3D lucu dalam berbagai pose ramah. Sangat pas untuk proyek aplikasi mobile, website anak-anak, atau maskot media sosial.",
    priceCommercial: 190000,
    sourceFileName: "3d_cats_collection.zip",
    tags: "kucing, 3d, lucu, maskot, ilustrasi",
    sales: 10,
    isDynamic: false
  },
  {
    id: "pattern-retro-memphis",
    title: "Motif Retro Memphis 90s",
    author: "Citra Kirana",
    price: 75000,
    category: "pattern",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23F2A65A'/><circle cx='200' cy='180' r='60' fill='%23F582A8' stroke='%23231F1B' stroke-width='6'/><rect x='450' y='100' width='120' height='120' fill='%233AB795' stroke='%23231F1B' stroke-width='6' transform='rotate(15 510 160)'/><path d='M 150 450 L 200 400 L 250 450 L 300 400 L 350 450' fill='none' stroke='%23231F1B' stroke-width='8' stroke-linecap='round'/><circle cx='550' cy='450' r='40' fill='%23FFF' stroke='%23231F1B' stroke-width='6'/></svg>",
    desc: "Pola berulang (seamless pattern) memphis retro ala tahun 90-an dengan warna pastel cerah. Menghadirkan kesan ceria dan energik pada kemasan produk.",
    priceCommercial: 150000,
    sourceFileName: "memphis_retro_90s.eps",
    tags: "pattern, memphis, retro, pastel, seamless",
    sales: 9,
    isDynamic: false
  },
  {
    id: "poster-wisata-bali",
    title: "Poster Wisata Estetik Bali",
    author: "Gede Artha",
    price: 130000,
    category: "poster",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23E76F51'/><circle cx='400' cy='300' r='180' fill='%23F4A261'/><path d='M 150 600 Q 120 400 250 350 Q 300 420 200 600 Z' fill='%23264653'/><path d='M 650 600 Q 680 350 550 300 Q 500 400 600 600 Z' fill='%23264653'/><path d='M 230 380 Q 150 250 50 300 M 230 380 Q 300 250 400 320' fill='none' stroke='%23264653' stroke-width='8' stroke-linecap='round'/></svg>",
    desc: "Poster perjalanan retro bergaya art-deco bertema keindahan pantai di Bali. Format siap cetak resolusi tinggi hingga ukuran A2.",
    priceCommercial: 260000,
    sourceFileName: "bali_travel_poster.pdf",
    tags: "poster, bali, wisata, retro, travel",
    sales: 7,
    isDynamic: false
  },
  {
    id: "avatar-kreatif",
    title: "Avatar Karakter Kreatif",
    author: "Lina Marlina",
    price: 55000,
    category: "aset",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%23457B9D'/><circle cx='280' cy='300' r='100' fill='%23A8DADC'/><path d='M 180 450 C 180 380 230 380 280 380 C 330 380 380 380 380 450 Z' fill='%231D3557'/><circle cx='520' cy='300' r='100' fill='%23F1FAEE'/><path d='M 420 450 C 420 380 470 380 520 380 C 570 380 620 380 620 450 Z' fill='%23E63946'/></svg>",
    desc: "Bundel 30 avatar karakter ilustrasi kreatif untuk tim atau profil pengguna website. Format siap pakai format SVG, AI, dan Figma.",
    priceCommercial: 110000,
    sourceFileName: "creative_avatars_pack.zip",
    tags: "avatar, ikon, ilustrasi, profil, aset",
    sales: 11,
    isDynamic: false
  },
  {
    id: "poster-musik-jazz",
    title: "Pamflet Konser Jazz Klasik",
    author: "Hendra Wijaya",
    price: 110000,
    category: "poster",
    img: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600' viewBox='0 0 800 600'><rect width='800' height='600' fill='%231A1A1A'/><path d='M 350 450 A 60 60 0 1 1 470 450 L 490 200 A 30 30 0 0 0 430 200' fill='none' stroke='%23E9C46A' stroke-width='12' stroke-linecap='round'/><circle cx='480' cy='220' r='20' fill='%23E76F51'/><circle cx='250' cy='180' r='15' fill='%23F4A261'/><path d='M 270 180 Q 300 150 330 180' fill='none' stroke='%23F4A261' stroke-width='4'/><text x='400' y='540' font-family='&quot;Space Grotesk&quot;, sans-serif' font-size='36' fill='%23FFF' font-weight='700' text-anchor='middle'>JAZZ NIGHT</text></svg>",
    desc: "Poster editorial retro bergaya kolase kertas bertema konser musik jazz klasik. Desain berkelas dengan nuansa warna monokrom hangat.",
    priceCommercial: 220000,
    sourceFileName: "classic_jazz_poster.psd",
    tags: "poster, musik, jazz, konser, klasik",
    sales: 4,
    isDynamic: false
  }
];

const DEFAULT_TRANSACTIONS = [
  { idTransaksi: 'TX-891230', tanggal: '16 Jul 2026', idKarya: 'kota-senja', judulKarya: 'Kota Senja', tipeLisensi: 'Personal', pendapatan: 85000, namaPembeli: 'Rangga Adi', timestamp: 1784200000000 },
  { idTransaksi: 'TX-349821', tanggal: '16 Jul 2026', idKarya: 'si-kumis', judulKarya: 'Si Kumis Penjaga Toko', tipeLisensi: 'Komersial', pendapatan: 250000, namaPembeli: 'Pembeli Tamu', timestamp: 1784210000000 },
  { idTransaksi: 'TX-781290', tanggal: '16 Jul 2026', idKarya: 'motif-daun', judulKarya: 'Motif Daun Kopi', tipeLisensi: 'Personal', pendapatan: 60000, namaPembeli: 'Farhan Ilyas', timestamp: 1784220000000 },
  { idTransaksi: 'TX-129084', tanggal: '16 Jul 2026', idKarya: 'suara-pesisir', judulKarya: 'Suara Pesisir', tipeLisensi: 'Komersial', pendapatan: 300000, namaPembeli: 'Pembeli Tamu', timestamp: 1784230000000 }
];

// Helper database functions
function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initDb = {
      users: DEFAULT_USERS,
      products: DEFAULT_PRODUCTS,
      transactions: DEFAULT_TRANSACTIONS,
      wishlists: {}
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(initDb, null, 2));
    return initDb;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'));
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// Helper to save base64 string to a file in /uploads
function saveBase64Image(base64Str) {
  if (!base64Str || !base64Str.startsWith('data:image/')) {
    return base64Str;
  }
  const matches = base64Str.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
  if (!matches || matches.length !== 3) {
    return base64Str;
  }
  const ext = matches[1].split('/')[1] || 'png';
  const buffer = Buffer.from(matches[2], 'base64');
  const filename = `img_${Date.now()}_${Math.floor(Math.random() * 1000)}.${ext}`;
  fs.writeFileSync(path.join(UPLOADS_DIR, filename), buffer);
  return `/uploads/${filename}`;
}

// --------------------------------------------------------
// API ENDPOINTS
// --------------------------------------------------------

// Auth API
app.post('/api/register', (req, res) => {
  const { username, email, password } = req.body;
  const db = readDb();
  if (db.users.find(u => u.username === username || u.email === email)) {
    return res.status(400).json({ success: false, message: 'Username atau Email sudah terdaftar.' });
  }
  const newUser = {
    id: db.users.length + 1,
    username,
    email,
    password,
    bio: '',
    avatarColor: ['#C1443B', '#2A6F97', '#40916C', '#F7B731', '#7209B7', '#4CC9F0'][Math.floor(Math.random() * 6)]
  };
  db.users.push(newUser);
  writeDb(db);
  res.json({ success: true, user: newUser });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  const db = readDb();
  const user = db.users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ success: false, message: 'Email atau password salah.' });
  }
  res.json({ success: true, user });
});

// Products API
app.get('/api/products', (req, res) => {
  const db = readDb();
  res.json(db.products);
});

app.get('/api/products/:id', (req, res) => {
  const db = readDb();
  const product = db.products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ message: 'Karya tidak ditemukan' });
  res.json(product);
});

app.post('/api/products', (req, res) => {
  const product = req.body;
  const db = readDb();

  // Save the Base64 image physically in the folder and update the path
  product.img = saveBase64Image(product.img);
  product.isDynamic = true;

  db.products.push(product);
  writeDb(db);
  res.json({ success: true, product });
});

app.put('/api/products/:id', (req, res) => {
  const db = readDb();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Karya tidak ditemukan' });

  const updatedProduct = req.body;
  
  // If the image is updated to a new base64 string, write it to folder
  if (updatedProduct.img && updatedProduct.img.startsWith('data:image/')) {
    // Optionally delete old file if it existed
    const oldProduct = db.products[index];
    if (oldProduct.img && oldProduct.img.startsWith('/uploads/')) {
      const oldPath = path.join(__dirname, oldProduct.img);
      if (fs.existsSync(oldPath)) {
        try { fs.unlinkSync(oldPath); } catch (e) {}
      }
    }
    updatedProduct.img = saveBase64Image(updatedProduct.img);
  }

  db.products[index] = {
    ...db.products[index],
    ...updatedProduct,
    id: req.params.id // Prevent ID modification
  };

  writeDb(db);
  res.json({ success: true, product: db.products[index] });
});

app.delete('/api/products/:id', (req, res) => {
  const db = readDb();
  const index = db.products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ message: 'Karya tidak ditemukan' });

  const product = db.products[index];
  
  // Delete uploaded physical image file
  if (product.img && product.img.startsWith('/uploads/')) {
    const imgPath = path.join(__dirname, product.img);
    if (fs.existsSync(imgPath)) {
      try { fs.unlinkSync(imgPath); } catch (e) {}
    }
  }

  db.products.splice(index, 1);
  writeDb(db);
  res.json({ success: true });
});

// Transactions API
app.get('/api/transactions', (req, res) => {
  const db = readDb();
  res.json(db.transactions);
});

app.post('/api/transactions', (req, res) => {
  const tx = req.body;
  const db = readDb();
  
  db.transactions.push(tx);

  // Update sales count of the product
  const product = db.products.find(p => p.id === tx.idKarya);
  if (product) {
    product.sales = (product.sales || 0) + 1;
  }

  writeDb(db);
  res.json({ success: true });
});

// Wishlists API
app.get('/api/wishlist/:username', (req, res) => {
  const db = readDb();
  const userWishlist = db.wishlists[req.params.username] || [];
  res.json(userWishlist);
});

app.post('/api/wishlist/:username/toggle', (req, res) => {
  const { productId } = req.body;
  const { username } = req.params;
  const db = readDb();

  if (!db.wishlists[username]) {
    db.wishlists[username] = [];
  }

  const list = db.wishlists[username];
  const idx = list.indexOf(productId);
  let added = false;

  if (idx === -1) {
    list.push(productId);
    added = true;
  } else {
    list.splice(idx, 1);
  }

  writeDb(db);
  res.json({ success: true, added });
});

// Profile Update API
app.post('/api/profile/update', (req, res) => {
  const { oldUsername, username, email, bio, avatarColor } = req.body;
  const db = readDb();

  const user = db.users.find(u => u.username === oldUsername);
  if (!user) return res.status(404).json({ success: false, message: 'User tidak ditemukan.' });

  // Update user profile fields
  user.username = username;
  user.email = email;
  user.bio = bio;
  user.avatarColor = avatarColor;

  // Update product authors
  db.products.forEach(p => {
    if (p.author === oldUsername) {
      p.author = username;
    }
  });

  // Update transaction buyer/seller names
  db.transactions.forEach(t => {
    if (t.namaPembeli === oldUsername) {
      t.namaPembeli = username;
    }
  });

  // Update wishlist keys
  if (db.wishlists[oldUsername] && oldUsername !== username) {
    db.wishlists[username] = db.wishlists[oldUsername];
    delete db.wishlists[oldUsername];
  }

  writeDb(db);
  res.json({ success: true, user });
});

app.get('/api/profile/:username', (req, res) => {
  const db = readDb();
  const user = db.users.find(u => u.username === req.params.username);
  if (!user) return res.status(404).json({ message: 'User tidak ditemukan' });
  res.json(user);
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server Rekaan running at http://localhost:${PORT}`);
});
