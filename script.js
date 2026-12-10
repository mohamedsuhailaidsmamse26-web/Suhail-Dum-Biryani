/* ==========================================================
   SUHAIL DUM BIRYANI - script.js
   Menu, cart, checkout demo, 3D hero, cinematic dish showcase
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Restaurant details (edit these when the client gives real details) ---------- */
  const CONFIG = {
    city: 'Tamil Nadu, India',
    address: '',          // full street address, e.g. '12 Main Road, Chennai'
    phone: '',            // e.g. '+91 98765 43210'
    email: '',            // e.g. 'hello@restaurant.com'
    hours: 'Daily, 11:00 AM to 11:00 PM (sample hours)',
    mapQuery: ''          // text used for the map, e.g. '12 Main Road, Chennai'
  };

  const GST_RATE = 0.05;
  const DELIVERY_FEE = 40;
  const FREE_DELIVERY_AT = 500;
  const MAX_QTY = 20;
  const STORAGE_KEY = 'sdb_cart_v1';

  /* ---------- Helpers ---------- */
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = typeof window.gsap !== 'undefined';
  const hasST = typeof window.ScrollTrigger !== 'undefined';
  const hasThree = typeof window.THREE !== 'undefined';
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const INR = (n) => '\u20B9' + Number(n).toLocaleString('en-IN');
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const U = (id) => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=700&q=75';

  let lenis = null;

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  }

  /* ---------- Menu data (sample menu and prices) ---------- */
  const MENU = [
    { id: 'chicken-dum-biryani', cat: 'biryani', name: 'Chicken Dum Biryani', price: 349, veg: false, badge: 'SIGNATURE', desc: 'Long-grain rice and marinated chicken, sealed and slow cooked on dum.', img: U('photo-1563379091339-03b21ab4a4f8') },
    { id: 'mutton-dum-biryani', cat: 'biryani', name: 'Mutton Dum Biryani', price: 449, veg: false, desc: 'Tender mutton layered with aromatic rice and whole spices.', img: U('photo-1589302168068-964664d93dc0') },
    { id: 'egg-biryani', cat: 'biryani', name: 'Egg Dum Biryani', price: 249, veg: false, desc: 'Spiced eggs nestled in fragrant dum rice, served with raita.', img: U('photo-1633945274405-b6c8069047b0') },
    { id: 'veg-dum-biryani', cat: 'biryani', name: 'Vegetable Dum Biryani', price: 279, veg: true, desc: 'Seasonal vegetables and saffron rice sealed and cooked on dum.', img: U('photo-1631515243349-e0cb75fb8d3a') },
    { id: 'chicken-65-biryani', cat: 'biryani', name: 'Chicken 65 Biryani', price: 379, veg: false, badge: 'SPICY', desc: 'Crisp chicken 65 folded into spicy dum biryani rice.', img: U('photo-1601050690597-df0568f70950') },

    { id: 'margherita-pizza', cat: 'pizza', name: 'Margherita Pizza', price: 299, veg: true, desc: 'Tomato sauce, melted mozzarella and fresh basil on a classic base.', img: U('photo-1574071318508-1cdbab80d002') },
    { id: 'pepperoni-pizza', cat: 'pizza', name: 'Chicken Pepperoni Pizza', price: 399, veg: false, desc: 'Chicken pepperoni slices over a bubbling layer of cheese.', img: U('photo-1565299624946-b28f40a0ae38') },
    { id: 'bbq-chicken-pizza', cat: 'pizza', name: 'BBQ Chicken Pizza', price: 429, veg: false, desc: 'Smoky barbecue sauce, grilled chicken and sliced onions.', img: U('photo-1513104890138-7c749659a591') },
    { id: 'paneer-tikka-pizza', cat: 'pizza', name: 'Paneer Tikka Pizza', price: 379, veg: true, desc: 'Tandoori paneer, capsicum and onions with a spicy tikka sauce.', img: U('photo-1604382354936-07c5d9983bd3') },

    { id: 'smash-chicken-burger', cat: 'burgers', name: 'Smash Chicken Burger', price: 199, veg: false, desc: 'Juicy chicken patty, melted cheese, lettuce and house sauce.', img: U('photo-1568901346375-23c9450c58cd') },
    { id: 'double-cheese-burger', cat: 'burgers', name: 'Double Cheese Burger', price: 249, veg: false, desc: 'Two patties, two slices of cheese and a toasted sesame bun.', img: U('photo-1571091718767-18b5b1457add') },
    { id: 'crispy-veg-burger', cat: 'burgers', name: 'Crispy Veg Burger', price: 169, veg: true, desc: 'A golden vegetable patty with fresh salad and creamy mayo.', img: U('photo-1550547660-d9450f859349') },
    { id: 'peri-peri-burger', cat: 'burgers', name: 'Peri Peri Chicken Burger', price: 229, veg: false, badge: 'SPICY', desc: 'Crispy chicken tossed in peri peri sauce with cool slaw.', img: U('photo-1553979459-d2229ba7433b') },

    { id: 'grilled-chicken-platter', cat: 'grill', name: 'Grilled Chicken Platter', price: 449, veg: false, badge: 'CHEF PICK', desc: 'Marinated chicken grilled over high heat with salad and chutney.', img: U('photo-1555939594-58d7cb561ad1') },
    { id: 'chicken-tikka', cat: 'grill', name: 'Chicken Tikka', price: 349, veg: false, desc: 'Yogurt and spice marinated chicken pieces, char grilled.', img: U('photo-1599487488170-d11ec9c172f0') },
    { id: 'paneer-tikka', cat: 'grill', name: 'Paneer Tikka', price: 299, veg: true, desc: 'Cottage cheese cubes with peppers and onions, grilled until smoky.', img: U('photo-1567188040759-fb8a883dc6d8') },
    { id: 'seekh-kebab', cat: 'grill', name: 'Chicken Seekh Kebab', price: 379, veg: false, desc: 'Minced chicken with herbs and spices, grilled on skewers.', img: U('photo-1529193591184-b1d58069ecdd') },
    { id: 'tandoori-chicken', cat: 'grill', name: 'Tandoori Chicken (Half)', price: 399, veg: false, desc: 'Half chicken marinated overnight and roasted until deeply flavoured.', img: U('photo-1532550907401-a500c9a57435') },

    { id: 'bbq-chicken-wings', cat: 'bbq', name: 'BBQ Chicken Wings', price: 349, veg: false, desc: 'Sticky smoky glaze on crisp-edged wings, finished with sesame.', img: U('photo-1544025162-d76694265947') },
    { id: 'bbq-chicken-skewers', cat: 'bbq', name: 'BBQ Chicken Skewers', price: 329, veg: false, desc: 'Chicken chunks brushed with barbecue sauce and flame grilled.', img: U('photo-1529692236671-f1f6cf9683ba') },
    { id: 'smoky-chicken-leg', cat: 'bbq', name: 'Smoky BBQ Chicken Leg', price: 299, veg: false, desc: 'A whole leg slow smoked and glazed with house barbecue sauce.', img: U('photo-1558030006-450675393462') },
    { id: 'bbq-paneer', cat: 'bbq', name: 'BBQ Paneer Skewers', price: 289, veg: true, desc: 'Paneer and vegetables glazed with barbecue sauce and grilled.', img: U('photo-1432139555190-58524dae6a55') },

    { id: 'french-fries', cat: 'sides', name: 'Classic French Fries', price: 129, veg: true, desc: 'Crisp golden fries lightly salted.', img: U('photo-1573080496219-bb080dd4f877') },
    { id: 'chicken-nuggets', cat: 'sides', name: 'Chicken Nuggets (8 pcs)', price: 179, veg: false, desc: 'Crunchy chicken nuggets with a creamy dip.', img: U('photo-1562967914-608f82629710') },
    { id: 'garlic-bread', cat: 'sides', name: 'Cheesy Garlic Bread', price: 149, veg: true, desc: 'Toasted bread with garlic butter and melted cheese.', img: U('photo-1573140247632-f8fd74997d5c') },
    { id: 'onion-rings', cat: 'sides', name: 'Onion Rings', price: 139, veg: true, desc: 'Thick-cut onion rings in a crisp golden batter.', img: U('photo-1639024471283-03518883512d') },
    { id: 'raita', cat: 'sides', name: 'Boondi Raita', price: 49, veg: true, desc: 'Cooling curd with boondi, cumin and mint.', img: U('photo-1626082927389-6cd097cdc6ec') },

    { id: 'fresh-lime-soda', cat: 'drinks', name: 'Fresh Lime Soda', price: 79, veg: true, desc: 'Fresh lime, soda and a pinch of salt or sugar.', img: U('photo-1513558161293-cdaf765ed2fd') },
    { id: 'mango-lassi', cat: 'drinks', name: 'Mango Lassi', price: 109, veg: true, desc: 'Thick chilled yogurt blended with sweet mango.', img: U('photo-1553530666-ba11a7da3888') },
    { id: 'cold-coffee', cat: 'drinks', name: 'Cold Coffee', price: 119, veg: true, desc: 'Chilled coffee blended with milk and ice.', img: U('photo-1461023058943-07fcbe16d735') },
    { id: 'mint-mojito', cat: 'drinks', name: 'Virgin Mint Mojito', price: 129, veg: true, desc: 'Mint, lime and soda over crushed ice. Alcohol free.', img: U('photo-1551024709-8f23befc6f87') },
    { id: 'soft-drink', cat: 'drinks', name: 'Soft Drink (300 ml)', price: 49, veg: true, desc: 'Chilled soft drink of your choice.', img: U('photo-1622483767028-3f66f32aef97') }
  ];
  const ITEMS = {};
  MENU.forEach((m) => { ITEMS[m.id] = m; });

  /* ---------- Cart state (saved in localStorage) ---------- */
  let cart = {};

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.keys(raw).forEach((id) => {
        const q = Math.floor(Number(raw[id]));
        if (ITEMS[id] && q >= 1) cart[id] = Math.min(q, MAX_QTY);
      });
    } catch (err) { cart = {}; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (err) { /* storage can be blocked */ }
  }
  const qtyOf = (id) => cart[id] || 0;
  const cartCount = () => Object.keys(cart).reduce((n, id) => n + cart[id], 0);

  function totals(orderType) {
    const subtotal = Object.keys(cart).reduce((s, id) => s + ITEMS[id].price * cart[id], 0);
    const gst = Math.round(subtotal * GST_RATE);
    let delivery = 0;
    if (subtotal > 0 && orderType !== 'pickup' && subtotal < FREE_DELIVERY_AT) delivery = DELIVERY_FEE;
    return { subtotal, gst, delivery, total: subtotal + gst + delivery };
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  }

  /* ---------- Navigation ---------- */
  const navToggle = $('#navToggle');
  const siteNav = $('#siteNav');

  function openNav() { siteNav.classList.add('open'); navToggle.setAttribute('aria-expanded', 'true'); lockScroll(true); }
  function closeNav() { siteNav.classList.remove('open'); navToggle.setAttribute('aria-expanded', 'false'); if (!anyDialogOpen()) lockScroll(false); }

  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }

  function setupNav() {
    navToggle.addEventListener('click', () => { siteNav.classList.contains('open') ? closeNav() : openNav(); });
    window.addEventListener('resize', () => { if (window.innerWidth >= 960 && siteNav.classList.contains('open')) closeNav(); });
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        const target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (siteNav.classList.contains('open')) closeNav();
        scrollToTarget(target);
        history.replaceState(null, '', id);
      });
    });
    const header = $('#siteHeader');
    const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Smooth scroll ---------- */
  function setupSmoothScroll() {
    if (reduceMotion || typeof window.Lenis === 'undefined') return;
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    if (hasGsap && hasST) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ---------- Split titles into characters ---------- */
  function splitTitles() {
    $$('.section-title.split').forEach((title) => {
      const label = title.textContent.replace(/\s+/g, ' ').trim();
      title.setAttribute('aria-label', label);
      const text = label;
      title.textContent = '';
      text.split(' ').forEach((word, i, arr) => {
        const w = document.createElement('span');
        w.className = 'word';
        w.setAttribute('aria-hidden', 'true');
        w.style.display = 'inline-block';
        w.style.whiteSpace = 'nowrap';
        Array.from(word).forEach((ch) => {
          const c = document.createElement('span');
          c.className = 'char';
          c.textContent = ch;
          w.appendChild(c);
        });
        title.appendChild(w);
        if (i < arr.length - 1) title.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* ---------- Image fallback (a broken photo never shows a broken icon) ---------- */
  document.addEventListener('error', (e) => {
    const img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    const holder = img.closest('.food-media, .cart-item, .story-visual, .dish-photo');
    if (holder && !holder.classList.contains('cart-item')) {
      holder.style.background = 'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.22), #140e0c 70%)';
    }
    img.style.visibility = 'hidden';
  }, true);

  /* ---------- Menu rendering and filters ---------- */
  const menuGrid = $('#menuGrid');
  let activeFilter = 'all';

  function actionHtml(id) {
    const q = qtyOf(id);
    const name = esc(ITEMS[id].name);
    if (q === 0) return '<button type="button" class="btn btn-gold btn-small" data-add="' + id + '" aria-label="Add ' + name + ' to cart">Add</button>';
    return '<div class="qty" role="group" aria-label="Quantity of ' + name + '">' +
      '<button type="button" data-dec="' + id + '" aria-label="Decrease quantity of ' + name + '">\u2212</button>' +
      '<output aria-live="polite">' + q + '</output>' +
      '<button type="button" data-inc="' + id + '" aria-label="Increase quantity of ' + name + '">+</button></div>';
  }

  function cardHtml(m) {
    const diet = m.veg ? 'veg' : 'non-veg';
    const dietLabel = m.veg ? 'Vegetarian' : 'Non-vegetarian';
    return '<article class="food-card" data-id="' + m.id + '">' +
      '<div class="food-media"><img src="' + m.img + '" alt="' + esc(m.name) + '" width="700" height="480" loading="lazy" decoding="async">' +
      '<span class="diet ' + diet + '" role="img" aria-label="' + dietLabel + '" title="' + dietLabel + '"></span>' +
      (m.badge ? '<span class="food-badge">' + esc(m.badge) + '</span>' : '') + '</div>' +
      '<div class="food-body"><h3 class="food-name">' + esc(m.name) + '</h3>' +
      '<p class="food-desc">' + esc(m.desc) + '</p>' +
      '<div class="food-foot"><span class="food-price">' + INR(m.price) + '</span>' +
      '<div class="food-action" data-for="' + m.id + '">' + actionHtml(m.id) + '</div></div></div></article>';
  }

  function renderMenu(animate) {
    const list = activeFilter === 'all' ? MENU : MENU.filter((m) => m.cat === activeFilter);
    menuGrid.innerHTML = list.map(cardHtml).join('');
    $('#resultCount').textContent = 'Showing ' + list.length + (list.length === 1 ? ' dish' : ' dishes');
    if (animate && hasGsap && !reduceMotion) {
      gsap.fromTo(menuGrid.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' });
    }
  }

  function setupFilters() {
    const buttons = $$('#filters .chip');
    buttons.forEach((b) => b.setAttribute('aria-pressed', b.classList.contains('is-active') ? 'true' : 'false'));
    $('#filters').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      buttons.forEach((b) => {
        const on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderMenu(true);
    });
  }

  function syncMenuActions() {
    $$('.food-action').forEach((el) => { el.innerHTML = actionHtml(el.dataset.for); });
  }

  /* ---------- Cart UI ---------- */
  const drawer = $('#cartDrawer');
  const backdrop = $('#backdrop');

  function renderCart() {
    const ids = Object.keys(cart);
    const empty = ids.length === 0;
    $('#cartEmpty').hidden = !empty;
    $('#cartItems').hidden = empty;
    $('#cartSummary').hidden = empty;

    $('#cartItems').innerHTML = ids.map((id) => {
      const m = ITEMS[id];
      const q = cart[id];
      const name = esc(m.name);
      return '<li class="cart-item"><img src="' + m.img + '" alt="" width="68" height="68" loading="lazy">' +
        '<div><p class="ci-name">' + name + '</p><p class="ci-price">' + INR(m.price) + ' each</p>' +
        '<div class="qty" role="group" aria-label="Quantity of ' + name + '">' +
        '<button type="button" data-dec="' + id + '" aria-label="Decrease quantity of ' + name + '">\u2212</button>' +
        '<output aria-live="polite">' + q + '</output>' +
        '<button type="button" data-inc="' + id + '" aria-label="Increase quantity of ' + name + '">+</button></div></div>' +
        '<div class="ci-side"><span class="ci-line">' + INR(m.price * q) + '</span>' +
        '<button type="button" class="ci-remove" data-remove="' + id + '" aria-label="Remove ' + name + ' from cart">Remove</button></div></li>';
    }).join('');

    const t = totals('delivery');
    $('#sumSubtotal').textContent = INR(t.subtotal);
    $('#sumGst').textContent = INR(t.gst);
    $('#sumDelivery').textContent = t.delivery === 0 ? 'Free' : INR(t.delivery);
    $('#sumTotal').textContent = INR(t.total);
    const hint = $('#deliveryHint');
    if (t.subtotal >= FREE_DELIVERY_AT) hint.textContent = 'Free delivery applied. Choose pickup at checkout if you prefer.';
    else if (t.subtotal > 0) hint.textContent = 'Add ' + INR(FREE_DELIVERY_AT - t.subtotal) + ' more for free delivery. Pickup has no delivery fee.';

    const countEl = $('#cartCount');
    const n = cartCount();
    countEl.textContent = n;
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    if (n > 0) countEl.classList.add('bump');
    $('#cartOpen').setAttribute('aria-label', 'Open cart, ' + n + (n === 1 ? ' item' : ' items'));
  }

  function changeQty(id, delta) {
    const q = Math.max(0, Math.min(MAX_QTY, qtyOf(id) + delta));
    if (q === 0) delete cart[id]; else cart[id] = q;
    saveCart();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    const kind = t.hasAttribute('data-add') ? 'add' : t.hasAttribute('data-inc') ? 'inc' : t.hasAttribute('data-dec') ? 'dec' : 'remove';
    const id = t.dataset[kind];
    if (!ITEMS[id]) return;

    const inCart = !!t.closest('#cartDrawer');
    const inCard = !!t.closest('.food-card');
    const before = qtyOf(id);

    if (kind === 'add' || kind === 'inc') {
      if (before >= MAX_QTY) { toast('Maximum ' + MAX_QTY + ' per item'); return; }
      changeQty(id, 1);
      if (kind === 'add') toast(ITEMS[id].name + ' added to cart');
    } else if (kind === 'dec') {
      changeQty(id, -1);
    } else {
      cart[id] && delete cart[id];
      saveCart();
      toast(ITEMS[id].name + ' removed');
    }

    renderCart();
    syncMenuActions();

    if (inCart) {
      const again = $('#cartItems [data-' + (kind === 'remove' ? 'inc' : kind) + '="' + id + '"]');
      (again || $('#checkoutBtn') || $('#cartClose')).focus();
    } else if (inCard) {
      const sel = '.food-action[data-for="' + id + '"] ';
      const next = $(sel + '[data-' + (qtyOf(id) > 0 ? (kind === 'dec' ? 'dec' : 'inc') : 'add') + ']') || $(sel + 'button');
      if (next) next.focus();
    }
  });

  /* ---------- Dialog helpers ---------- */
  let lastFocus = null;
  const modals = { checkout: $('#checkoutModal'), confirm: $('#confirmModal') };

  function anyDialogOpen() {