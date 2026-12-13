// ==========================================
// 1. ДАНІ ТОВАРІВ (COZY CARRY)
// ==========================================
const PRODUCTS = [
  {
    id: 1,
    section: 'special',
    category: 'tote',
    title: 'Сумка "Елеганс"',
    enTitle: 'Elegance Structured Bag',
    oldPrice: 4800,
    price: 3600,
    badge: 'Sale -25%',
    sku: '#1080101',
    color: '#2e1c21',
    accent: '#d8b47c',
    shape: 'kelly',
    image: 'Photographs/Rectangle 69.png'
  },
  {
    id: 2,
    section: 'special',
    category: 'tote',
    title: 'Тоут "Верона"',
    enTitle: 'Verona Winged Tote',
    oldPrice: 3500,
    price: 2490,
    badge: 'Sale -29%',
    sku: '#1080102',
    color: '#6e3b38',
    accent: '#c89b6e',
    shape: 'winged',
    image: 'Photographs/Rectangle 22.png'
  },
  {
    id: 3,
    section: 'special',
    category: 'tote',
    title: 'Сумка "Мері"',
    enTitle: 'Mary Soft Pouch',
    oldPrice: 2200,
    price: 1650,
    badge: 'Sale -25%',
    sku: '#1080103',
    color: '#e6cfc6',
    accent: '#9c6e5c',
    shape: 'soft',
    image: 'Photographs/Rectangle 23.png'
  },
  {
    id: 4,
    section: 'special',
    category: 'crossbody',
    title: 'Сумка-крос-боді "Тревел"',
    enTitle: 'Travel Saddle Crossbody',
    oldPrice: 2900,
    price: 2030,
    badge: 'Sale -30%',
    sku: '#1080104',
    color: '#7a3e28',
    accent: '#e2bd78',
    shape: 'crossbody',
    image: 'Photographs/Rectangle 14.png'
  },
  {
    id: 5,
    section: 'new',
    category: 'tote',
    title: 'Сумка-тоут "Стелла"',
    enTitle: 'Stella Cognac Tote',
    price: 2890,
    badge: 'New!',
    sku: '#1080201',
    color: '#753320',
    accent: '#e4be7b',
    shape: 'tote',
    image: 'Photographs/Rectangle 22.png'
  },
  {
    id: 6,
    section: 'new',
    category: 'tote',
    title: 'Сумка "Амулі"',
    enTitle: 'Amuli Cream Satchel',
    price: 1950,
    badge: 'New!',
    sku: '#1080202',
    color: '#efe1dc',
    accent: '#d6b06b',
    shape: 'kelly',
    image: 'Photographs/Rectangle 23.png'
  },
  {
    id: 7,
    section: 'new',
    category: 'tote',
    title: 'Сумка "Аміка"',
    enTitle: 'Amika Suede Birkin',
    price: 2840,
    badge: 'New!',
    sku: '#1080203',
    color: '#735351',
    accent: '#d4af6a',
    shape: 'birkin',
    image: 'Photographs/Rectangle 21.png'
  },
  {
    id: 8,
    section: 'new',
    category: 'crossbody',
    title: 'Сумка-тоут "Васкрах"',
    enTitle: 'Vaskrah Ivory Flap',
    price: 2850,
    badge: 'New!',
    sku: '#1080204',
    color: '#f2e2dc',
    accent: '#d9b56c',
    shape: 'flap',
    image: 'Photographs/Rectangle 60.png'
  },
  {
    id: 9,
    section: 'catalog',
    category: 'tote',
    title: 'Коричнева класична сумка',
    enTitle: 'Classic Brown Satchel',
    price: 5800,
    badge: 'Hit',
    sku: '#1080301',
    color: '#6b3e31',
    accent: '#d8b47c',
    shape: 'crossbody',
    image: 'Photographs/Rectangle 14.png'
  },
  {
    id: 10,
    section: 'catalog',
    category: 'clutches',
    title: 'Чорний клатч',
    enTitle: 'Elegant Black Clutch',
    price: 10900,
    badge: 'Luxury',
    sku: '#1080302',
    color: '#251e22',
    accent: '#e2bd78',
    shape: 'kelly',
    image: 'Photographs/Rectangle 43.png'
  },
  {
    id: 11,
    section: 'catalog',
    category: 'crossbody',
    title: 'Мінімалістичні міні-сумки / хобо',
    enTitle: 'Chocolate Moon Hobo Set',
    price: 6700,
    badge: 'Set',
    sku: '#1080303',
    color: '#4c2b27',
    accent: '#d4b499',
    shape: 'hobo',
    image: 'Photographs/Rectangle 16.png'
  },
  {
    id: 12,
    section: 'catalog',
    category: 'tote',
    title: 'Комбінована сумка через плече',
    enTitle: 'Vintage Pattern Tote',
    price: 9500,
    badge: 'New',
    sku: '#1080304',
    color: '#e5a7a1',
    accent: '#c2d1b2',
    shape: 'flap',
    image: 'Photographs/Rectangle 23.png'
  },
  {
    id: 13,
    section: 'catalog',
    category: 'crossbody',
    title: 'Червона сумка через плече',
    enTitle: 'Scarlet Crossbody',
    price: 7850,
    badge: 'Trend',
    sku: '#1080305',
    color: '#9e1922',
    accent: '#e8a23a',
    shape: 'flap',
    image: 'Photographs/Rectangle 21.png'
  },
  {
    id: 14,
    section: 'catalog',
    category: 'travel',
    title: 'Колекція класичних сумок різних кольорів',
    enTitle: 'Rainbow Shelf Satchel Collection',
    price: 8900,
    badge: 'Collection',
    sku: '#1080306',
    color: '#e69d28',
    accent: '#9cc3d5',
    shape: 'boston',
    image: 'Photographs/Rectangle 24.png'
  }
];

function createBagSVG(bag) {
  if (bag && bag.image) {
    return `<img src="${bag.image}" alt="${bag.title || 'Сумка'}" class="product-photo" loading="lazy">`;
  }

  const c = bag.color;
  const a = bag.accent;

  if (bag.shape === 'hobo') {
    return `<svg viewBox="0 0 140 140">
      <path d="M42,58 C42,25 98,25 98,58" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round"/>
      <path d="M26,62 C26,112 114,112 114,62 C95,74 45,74 26,62 Z" fill="${c}"/>
      <circle cx="70" cy="33" r="5" fill="${a}"/>
    </svg>`;
  }

  if (bag.shape === 'crossbody') {
    return `<svg viewBox="0 0 140 140">
      <path d="M35,72 L70,18 L105,72" fill="none" stroke="${c}" stroke-width="3.5"/>
      <rect x="26" y="72" width="88" height="46" rx="10" fill="${c}"/>
      <path d="M26,80 L114,80" stroke="rgba(0,0,0,0.2)" stroke-width="2"/>
      <rect x="66" y="86" width="8" height="14" rx="2" fill="${a}"/>
    </svg>`;
  }

  if (bag.shape === 'winged') {
    return `<svg viewBox="0 0 140 140">
      <path d="M50,62 C50,30 90,30 90,62" fill="none" stroke="${c}" stroke-width="4.5"/>
      <polygon points="36,62 104,62 118,92 98,116 42,116 22,92" fill="${c}"/>
      <rect x="66" y="74" width="8" height="8" rx="1.5" fill="${a}"/>
    </svg>`;
  }

  return `<svg viewBox="0 0 140 140">
    <path d="M48,56 C48,26 92,26 92,56" fill="none" stroke="${c}" stroke-width="5"/>
    <polygon points="34,56 106,56 114,116 26,116" fill="${c}"/>
    <rect x="34" y="68" width="72" height="5" fill="rgba(0,0,0,0.18)"/>
    <rect x="64" y="65" width="12" height="11" rx="2" fill="${a}"/>
  </svg>`;
}

// ==========================================
// 2. СТАН КОШИКА ТА ОБРАНОГО
// ==========================================
const favorites = new Set();
let cart = [
  { title: 'Сумка через плече сумка-тоут "Мілан"', price: 1850, bag: PRODUCTS[0] },
  { title: 'Сумка на ланцюжку крос-боді "Париж"', price: 2400, bag: PRODUCTS[3] },
  { title: 'Рюкзак "Берлін"', price: 1900, bag: PRODUCTS[6] }
];
let discountMultiplier = 1;

function showToast(text) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = text;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2800);
}

function updateCounters() {
  const favEl = document.getElementById('favCount');
  const cartEl = document.getElementById('cartCount');
  if (favEl) favEl.textContent = favorites.size;
  if (cartEl) cartEl.textContent = cart.length;
}

// ==========================================
// 3. РЕНДЕР КАРТОК
// ==========================================
function renderTealCard(product) {
  const isFav = favorites.has(product.id);
  return `
    <article class="product-card-teal tilt-card" data-tilt>
      <div>
        <div class="card-img-box" onclick="openProductDetail(${product.id})">
          ${createBagSVG(product)}
        </div>
        <div class="card-title" onclick="openProductDetail(${product.id})">
          ${product.title}
        </div>
        ${product.oldPrice ? `<div class="old-price">${product.oldPrice.toLocaleString('uk-UA')} грн</div>` : ''}
        <div class="current-price">${product.price.toLocaleString('uk-UA')} грн</div>
      </div>

      <div class="card-footer-row">
        <span class="tag-badge">${product.badge}</span>
        <div class="card-mini-actions">
          <button type="button" class="mini-action-btn ${isFav ? 'active' : ''}" onclick="toggleFav(${product.id}, this)" title="В обране">
            <img src="Иконки/ant-design_heart-filled.png" alt="В обране" class="mini-icon-img">
          </button>
          <button type="button" class="mini-action-btn" onclick="addToCart(${product.id}, this)" title="Додати до кошика">
            <img src="Иконки/boxicons_shopping-bag-alt-filled.png" alt="До кошика" class="mini-icon-img">
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog(category = 'all', query = '') {
  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = PRODUCTS.filter(p => {
    const matchCat = category === 'all' || p.category === category;
    const matchQuery = !normalizedQuery
      || p.title.toLowerCase().includes(normalizedQuery)
      || p.enTitle.toLowerCase().includes(normalizedQuery);
    return matchCat && matchQuery;
  });

  grid.innerHTML = filtered.map(p => `
    <article class="marble-product-card tilt-card" data-tilt>
      <div>
        <div class="marble-img-wrap" onclick="openProductDetail(${p.id})">
          ${createBagSVG(p)}
        </div>
        <div class="marble-card-title">${p.enTitle}</div>
        <div class="marble-card-sub">${p.title}</div>
        <div class="marble-card-price">${p.price.toLocaleString('uk-UA')} грн</div>
      </div>
      <button type="button" class="btn-pill-outline-dark" onclick="addToCart(${p.id}, this)">
        До кошика
      </button>
    </article>
  `).join('');

  initTiltPhysics();
}

function initLists() {
  const specialGrid = document.getElementById('specialOffersGrid');
  const newGrid = document.getElementById('newArrivalsGrid');

  if (specialGrid) {
    specialGrid.innerHTML = PRODUCTS.filter(p => p.section === 'special').map(renderTealCard).join('');
  }

  if (newGrid) {
    newGrid.innerHTML = PRODUCTS.filter(p => p.section === 'new').map(renderTealCard).join('');
  }

  renderCatalog();

  document.querySelectorAll('.order-thumb').forEach(el => {
    if (el.dataset.img) {
      el.innerHTML = `<img src="${el.dataset.img}" alt="Замовлення" class="product-photo">`;
      return;
    }
    const idx = Number(el.dataset.bag) || 0;
    const safeBag = PRODUCTS[idx] || PRODUCTS[0];
    el.innerHTML = createBagSVG(safeBag);
  });

  updateCounters();
  renderCheckoutSummary();
  initTiltPhysics();
}

// ==========================================
// 4. ДІЇ КОРИСТУВАЧА ТА НАВІГАЦІЯ
// ==========================================
window.toggleFav = function(id, btn) {
  if (favorites.has(id)) {
    favorites.delete(id);
    if (btn) btn.classList.remove('active');
    showToast('Видалено з обраного');
  } else {
    favorites.add(id);
    if (btn) btn.classList.add('active');
    showToast('Додано до обраного ♥️');
  }
  updateCounters();
};

window.addToCart = function(id, sourceEl = null) {
  const product = PRODUCTS.find(p => p.id === id);
  if (!product) return;

  flyBagToCart(product, sourceEl);

  cart.push({
    title: product.title,
    price: product.price,
    bag: product
  });

  updateCounters();
  renderCheckoutSummary();
  showToast(`Cozy Carry: "${product.title}" додано до кошика`);
};

window.openProductDetail = function(id) {
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  document.getElementById('detailImageBox').innerHTML = createBagSVG(product);
  document.getElementById('detailTitle').textContent = product.title;
  document.getElementById('detailSku').textContent = product.sku;
  document.getElementById('detailPrice').textContent = product.price;

  document.getElementById('detailAddToCart').onclick = function() {
    addToCart(product.id, this);
  };

  document.getElementById('detailBuyNow').onclick = function() {
    addToCart(product.id, this);
    switchView('checkout');
  };

  switchView('product');
};

function renderCheckoutSummary() {
  const list = document.getElementById('checkoutItemsList');
  if (!list) return;

  list.innerHTML = cart.map(item => `
    <div class="summary-item-row">
      <div class="summary-thumb">${createBagSVG(item.bag)}</div>
      <span>${item.title}</span>
      <strong>${item.price.toFixed(2)} грн</strong>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0) * discountMultiplier;
  const delivery = cart.length ? 100 : 0;

  document.getElementById('subtotalVal').textContent = `${Math.round(subtotal)} грн`;
  document.getElementById('deliveryVal').textContent = `${delivery} грн`;
  document.getElementById('totalVal').textContent = `${(subtotal + delivery).toFixed(2)} грн`;
}

function switchView(viewName) {
  document.querySelectorAll('.page-view').forEach(v => v.classList.remove('active'));
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

  if (viewName === 'sales') {
    document.getElementById('view-home').classList.add('active');
    document.getElementById('sales-section').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (viewName === 'news') {
    document.getElementById('view-home').classList.add('active');
    document.getElementById('news-section').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  if (viewName === 'about') {
    document.getElementById('view-home').classList.add('active');
    document.getElementById('about-section').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');

  document.querySelectorAll(`.nav-link[data-nav="${viewName}"]`).forEach(l => l.classList.add('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('[data-nav]').forEach(el => {
  el.addEventListener('click', e => {
    e.preventDefault();
    switchView(el.dataset.nav);
  });
});

document.querySelectorAll('#categoryFilterList li').forEach(li => {
  li.addEventListener('click', () => {
    document.querySelectorAll('#categoryFilterList li').forEach(i => i.classList.remove('active'));
    li.classList.add('active');
    renderCatalog(li.dataset.cat, document.getElementById('searchInput').value);
  });
});

document.getElementById('searchInput').addEventListener('input', e => {
  switchView('catalog');
  renderCatalog('all', e.target.value);
});

document.querySelectorAll('.option-selector').forEach(group => {
  group.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      group.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });
});

document.getElementById('applyPromoBtn').addEventListener('click', () => {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  if (code) {
    discountMultiplier = 0.9;
    renderCheckoutSummary();
    showToast(`Промокод "${code}" застосовано (-10%)!`);
  }
});

document.getElementById('checkoutForm').addEventListener('submit', e => {
  e.preventDefault();
  showToast('Дякуємо за замовлення в Cozy Carry! ✨');
  cart = [];
  discountMultiplier = 1;
  updateCounters();
  renderCheckoutSummary();
  setTimeout(() => switchView('profile'), 1200);
});

// ==========================================
// 5. АНІМАЦІЯ: ПОЛІТ СУМКИ ПО КРИВІЙ БЕЗЬЄ +
// СПАЛАХ ІСКР + ПРУЖИННИЙ ВІДСКОК
// ==========================================
function flyBagToCart(product, sourceEl) {
  const cartBtn = document.getElementById('headerCartBtn');
  if (!cartBtn) return;

  const card = sourceEl ? sourceEl.closest('.product-card-teal, .marble-product-card, .product-detail-container') : null;
  const imgBox = card ? card.querySelector('.card-img-box, .marble-img-wrap, #detailImageBox') : null;
  const startRect = (imgBox || sourceEl || document.body).getBoundingClientRect();
  const endRect = cartBtn.getBoundingClientRect();

  const p0 = {
    x: startRect.left + startRect.width / 2,
    y: startRect.top + startRect.height / 2
  };
  const p2 = {
    x: endRect.left + endRect.width / 2,
    y: endRect.top + endRect.height / 2
  };
  const p1 = {
    x: (p0.x + p2.x) / 2 + (p0.x < p2.x ? 80 : -80),
    y: Math.min(p0.y, p2.y) - 150
  };

  const flyer = document.createElement('div');
  flyer.className = 'bezier-flyer';
  flyer.innerHTML = createBagSVG(product);
  document.body.appendChild(flyer);

  const duration = 720;
  const startTime = performance.now();

  function step(now) {
    const rawT = Math.min((now - startTime) / duration, 1);
    const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;

    const invT = 1 - t;
    const x = invT * invT * p0.x + 2 * invT * t * p1.x + t * t * p2.x;
    const y = invT * invT * p0.y + 2 * invT * t * p1.y + t * t * p2.y;

    const scale = 1 - t * 0.68;
    const rotate = Math.sin(rawT * Math.PI) * 28;
    const opacity = rawT > 0.85 ? 1 - (rawT - 0.85) / 0.15 : 1;

    flyer.style.transform = `translate3d(${x - 36}px, ${y - 36}px, 0) scale(${scale}) rotate(${rotate}deg)`;
    flyer.style.opacity = opacity;

    if (rawT < 1) {
      requestAnimationFrame(step);
    } else {
      flyer.remove();
      triggerCartImpact(p2.x, p2.y, cartBtn);
    }
  }

  requestAnimationFrame(step);
}

function triggerCartImpact(cx, cy, cartBtn) {
  cartBtn.classList.remove('cart-bounce');
  void cartBtn.offsetWidth;
  cartBtn.classList.add('cart-bounce');

  const colors = ['#ff9ef3', '#7db4bd', '#ffe66d', '#ffffff'];
  for (let i = 0; i < 12; i++) {
    const spark = document.createElement('span');
    spark.className = 'impact-spark';
    const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.3;
    const dist = 24 + Math.random() * 24;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;

    spark.style.left = `${cx}px`;
    spark.style.top = `${cy}px`;
    spark.style.background = colors[i % colors.length];
    spark.style.setProperty('--dx', `${dx}px`);
    spark.style.setProperty('--dy', `${dy}px`);

    document.body.appendChild(spark);
    setTimeout(() => spark.remove(), 520);
  }
}

// ==========================================
// 6. 3D TILT ФІЗИКА + ФОНОВИЙ CANVAS
// ==========================================
function initTiltPhysics() {
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.onmousemove = e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-4px)`;
    };

    card.onmouseleave = () => {
      card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0px)';
    };
  });
}

(function initAmbientCanvas() {
  const canvas = document.getElementById('ambient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = window.innerWidth;
  let height = window.innerHeight;
  const mouse = { x: -999, y: -999 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  resize();

  const orbs = Array.from({ length: 24 }, (_, i) => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: 8 + Math.random() * 26,
    vx: (Math.random() - 0.5) * 0.7,
    vy: (Math.random() - 0.5) * 0.7,
    phase: Math.random() * Math.PI * 2,
    hue: i % 2 === 0 ? 'rgba(255, 158, 243, 0.28)' : 'rgba(125, 180, 189, 0.25)'
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    orbs.forEach(orb => {
      orb.phase += 0.015;
      orb.x += orb.vx + Math.sin(orb.phase) * 0.3;
      orb.y += orb.vy + Math.cos(orb.phase) * 0.3;

      const dx = orb.x - mouse.x;
      const dy = orb.y - mouse.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 140 && dist > 0) {
        const force = (140 - dist) / 140;
        orb.x += (dx / dist) * force * 3.5;
        orb.y += (dy / dist) * force * 3.5;
      }

      if (orb.x < -40) orb.x = width + 40;
      if (orb.x > width + 40) orb.x = -40;
      if (orb.y < -40) orb.y = height + 40;
      if (orb.y > height + 40) orb.y = -40;

      const grad = ctx.createRadialGradient(
        orb.x - orb.r * 0.3,
        orb.y - orb.r * 0.3,
        orb.r * 0.1,
        orb.x,
        orb.y,
        orb.r
      );
      grad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      grad.addColorStop(1, orb.hue);

      ctx.beginPath();
      ctx.arc(orb.x, orb.y, orb.r, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();
    });

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
})();

initLists();