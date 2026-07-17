// Rekaan — Global JavaScript & State Management

// Safe storage wrapper to prevent SecurityError on file:/// browser protocol
const safeStorage = {
  data: {},
  getItem(key) {
    try {
      return localStorage.getItem(key);
    } catch (e) {
      console.warn('localStorage is blocked. Using in-memory fallback.', e);
      return this.data[key] || null;
    }
  },
  setItem(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (e) {
      console.warn('localStorage is blocked. Using in-memory fallback.', e);
      this.data[key] = String(value);
    }
  },
  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (e) {
      console.warn('localStorage is blocked. Using in-memory fallback.', e);
      delete this.data[key];
    }
  }
};
window.safeStorage = safeStorage;

// 1. Static Database (Default Products)
const STATIC_PRODUCTS = window.REKAAN_PRODUCTS || [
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
    tags: "senja, kota, abstrak, vector"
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
    tags: "3d, karakter, kumis, maskot"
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
    tags: "pattern, seamless, kopi, daun"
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
    tags: "poster, kolase, pesisir, laut"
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
    tags: "neon, retro, cyberpunk, ikon, aset"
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
    tags: "kucing, 3d, lucu, maskot, ilustrasi"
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
    tags: "pattern, memphis, retro, pastel, seamless"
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
    tags: "poster, bali, wisata, retro, travel"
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
    tags: "avatar, ikon, ilustrasi, profil, aset"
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
    tags: "poster, musik, jazz, konser, klasik"
  }
];

/// Global In-Memory Cache
window.RekaanCache = {
  products: [],
  transactions: [],
  wishlist: []
};

// 2. Global Database Controller
window.RekaanDB = {
  async init() {
    try {
      const [productsRes, txRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/transactions')
      ]);
      window.RekaanCache.products = await productsRes.json();
      window.RekaanCache.transactions = await txRes.json();
      
      const username = window.RekaanAuth.getUser();
      if (username) {
        const wishlistRes = await fetch(`/api/wishlist/${encodeURIComponent(username)}`);
        window.RekaanCache.wishlist = await wishlistRes.json();
      } else {
        window.RekaanCache.wishlist = JSON.parse(window.safeStorage.getItem('wishlist_guest')) || [];
      }
    } catch (e) {
      console.warn("Failed to sync with backend server. Offline fallback enabled.", e);
      // Fallback: Populate with static products if the backend is not running
      window.RekaanCache.products = STATIC_PRODUCTS;
      window.RekaanCache.transactions = [];
      window.RekaanCache.wishlist = JSON.parse(window.safeStorage.getItem('wishlist_guest')) || [];
    }
  },

  getStatic() {
    return STATIC_PRODUCTS;
  },

  getDynamic() {
    return window.RekaanCache.products.filter(p => p.isDynamic);
  },

  getAll() {
    return window.RekaanCache.products;
  },

  getById(id) {
    return window.RekaanCache.products.find(item => item.id === id) || null;
  },

  async add(product) {
    try {
      const res = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product)
      });
      const data = await res.json();
      if (data.success) {
        window.RekaanCache.products.push(data.product);
      }
      return data.success;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  async update(id, updatedProduct) {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProduct)
      });
      const data = await res.json();
      if (data.success) {
        const idx = window.RekaanCache.products.findIndex(p => p.id === id);
        if (idx !== -1) {
          window.RekaanCache.products[idx] = data.product;
        }
      }
      return data.success;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  async delete(id) {
    try {
      const res = await fetch(`/api/products/${encodeURIComponent(id)}`, {
        method: 'DELETE'
      });
      const data = await res.json();
      if (data.success) {
        window.RekaanCache.products = window.RekaanCache.products.filter(p => p.id !== id);
      }
      return data.success;
    } catch (e) {
      console.error(e);
      return false;
    }
  },

  getTransactions(creatorName) {
    const list = window.RekaanCache.transactions;
    if (!creatorName) return list;
    
    // Filter transactions on works owned by creatorName
    const myWorks = this.getAll().filter(p => p.author === creatorName);
    const myWorkIds = myWorks.map(w => w.id);
    return list.filter(t => myWorkIds.includes(t.idKarya));
  },

  async addTransaction(tx) {
    try {
      const res = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tx)
      });
      const data = await res.json();
      if (data.success) {
        window.RekaanCache.transactions.unshift(tx);
        // Increment local sales count
        const product = window.RekaanCache.products.find(p => p.id === tx.idKarya);
        if (product) {
          product.sales = (product.sales || 0) + 1;
        }
      }
      return data.success;
    } catch(e) {
      console.error(e);
      return false;
    }
  }
};

// 3. Custom Toast Notification System
window.RekaanToast = {
  show(message, type = 'success') {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `rekaan-toast ${type}`;
    
    let icon = '✨';
    if (type === 'success') icon = '✅';
    else if (type === 'error') icon = '❌';
    else if (type === 'warning') icon = '⚠️';
    else if (type === 'info') icon = 'ℹ️';

    toast.innerHTML = `
      <span class="toast-icon">${icon}</span>
      <span class="toast-message">${message}</span>
      <button class="toast-close">&times;</button>
    `;

    container.appendChild(toast);

    // Trigger reflow for slide-in animation
    toast.offsetHeight;
    toast.classList.add('visible');

    const closeToast = () => {
      toast.classList.remove('visible');
      toast.classList.add('slide-out');
      setTimeout(() => {
        toast.remove();
      }, 300);
    };

    toast.querySelector('.toast-close').addEventListener('click', closeToast);
    setTimeout(closeToast, 4000);
  }
};

// 4. Session & Authentication Helper
window.RekaanAuth = {
  getUser() {
    return window.safeStorage.getItem('userAktif') || null;
  },
  
  login(username) {
    window.safeStorage.setItem('userAktif', username);
  },

  logout() {
    window.safeStorage.removeItem('userAktif');
    window.RekaanToast.show('Anda telah keluar sesi.', 'info');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1000);
  }
};

// 5. Global Navigation & Interactions Setup
document.addEventListener('DOMContentLoaded', () => {
  console.log('Rekaan Premium UI/UX Ready.');

  // Header Scroll Shadow effect
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Render Header Auth States
  setupHeaderAuth();
});

// Setup dynamic header buttons based on login state
function setupHeaderAuth() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  let authContainer = nav.querySelector('.nav-auth-container') || nav.querySelector('div[style*="display:flex"][style*="gap:12px"]') || nav.querySelector('div[style*="display: flex"][style*="gap: 12px"]');
  
  if (!authContainer) {
    const navLinks = nav.querySelector('.nav-links');
    if (navLinks) {
      authContainer = document.createElement('div');
      authContainer.className = 'nav-auth-container';
      nav.appendChild(authContainer);
    } else {
      return;
    }
  } else {
    authContainer.className = 'nav-auth-container';
    authContainer.removeAttribute('style');
  }

  const user = window.RekaanAuth.getUser();

  if (user) {
    const initial = user.charAt(0).toUpperCase();
    const avatarColor = window.safeStorage.getItem('userAvatarColor') || '#C1443B';
    authContainer.innerHTML = `
      <div class="user-nav-wrapper">
        <button class="user-profile-btn" id="profile-dropdown-btn">
          <span class="user-avatar" style="background-color: ${avatarColor}">${initial}</span>
          <span class="user-name">${user}</span>
          <svg class="chevron-icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
        <div class="profile-dropdown" id="profile-dropdown-menu">
          <div class="dropdown-header">
            <p class="greeting">Halo, Kreator!</p>
            <p class="name">${user}</p>
          </div>
          <a href="dashboard.html" class="dropdown-link">
            <span>📈</span> Dasbor Kreator
          </a>
          <a href="dashboard.html?tab=upload" class="dropdown-link">
            <span>🚀</span> Upload Karya Baru
          </a>
          <div class="dropdown-divider"></div>
          <button class="dropdown-link logout-btn" id="nav-logout-btn">
            <span>🚪</span> Keluar Sesi
          </button>
        </div>
      </div>
    `;

    const btn = document.getElementById('profile-dropdown-btn');
    const menu = document.getElementById('profile-dropdown-menu');
    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('show');
        btn.classList.toggle('active');
      });

      document.addEventListener('click', () => {
        menu.classList.remove('show');
        btn.classList.remove('active');
      });
    }

    const logoutBtn = document.getElementById('nav-logout-btn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.RekaanAuth.logout();
      });
    }

    // Redirect any links pointing to login.html to go to dashboard.html instead
    document.querySelectorAll('a[href^="login.html"]').forEach(link => {
      link.setAttribute('href', 'dashboard.html');
    });
  } else {
    authContainer.innerHTML = `
      <a href="login.html" class="btn btn-login">Masuk</a>
      <a href="login.html?mode=register" class="btn btn-solid btn-register">Mulai jual karya</a>
    `;
  }
}

// 6. Wishlist Controller
window.RekaanWishlist = {
  getAll() {
    return window.RekaanCache.wishlist;
  },

  async toggle(productId) {
    const username = window.RekaanAuth.getUser();
    if (username) {
      try {
        const res = await fetch(`/api/wishlist/${encodeURIComponent(username)}/toggle`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ productId })
        });
        const data = await res.json();
        if (data.success) {
          const idx = window.RekaanCache.wishlist.indexOf(productId);
          if (idx === -1) {
            window.RekaanCache.wishlist.push(productId);
          } else {
            window.RekaanCache.wishlist.splice(idx, 1);
          }
        }
        return data.added;
      } catch (e) {
        console.error(e);
        return false;
      }
    } else {
      // Guest local storage fallback
      let list = JSON.parse(window.safeStorage.getItem('wishlist_guest')) || [];
      const idx = list.indexOf(productId);
      let added = false;
      if (idx === -1) {
        list.push(productId);
        added = true;
      } else {
        list.splice(idx, 1);
      }
      window.safeStorage.setItem('wishlist_guest', JSON.stringify(list));
      window.RekaanCache.wishlist = list;
      return added;
    }
  },

  has(productId) {
    return this.getAll().includes(productId);
  }
};
