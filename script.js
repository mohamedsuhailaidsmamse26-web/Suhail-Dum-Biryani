/* ==========================================================
   SUHAIL DUM BIRYANI - script.js (loader)
   Loads the three parts in order: menu-data.js, shop.js, fx.js.
   If anything fails, the loading screen is removed so the
   website is never stuck, and the menu still works.
   ========================================================== */
(function () {
  'use strict';

  var parts = ['menu-data.js', 'shop.js', 'fx.js'];
  var index = 0;

  function showSite() {
    var loader = document.getElementById('loader');
    if (loader) loader.style.display = 'none';
    document.body.classList.remove('is-loading');
    document.documentElement.classList.remove('js');
  }

  function fail(name) {
    showSite();
    if (window.console) console.error('Could not load ' + name);
  }

  function next() {
    if (index >= parts.length) return;
    var name = parts[index++];
    var tag = document.createElement('script');
    tag.src = name;
    tag.onload = next;
    tag.onerror = function () { fail(name); };
    document.body.appendChild(tag);
  }

  window.addEventListener('error', function (e) {
    if (e && e.filename && /(menu-data|shop|fx)\.js/.test(e.filename)) showSite();
  });

  // Safety net: never leave a visitor on the loading screen
  setTimeout(function () {
    var loader = document.getElementById('loader');
    if (loader && loader.style.display !== 'none' && document.body.classList.contains('is-loading')) {
      var pct = parseInt((document.getElementById('loaderCount') || {}).textContent, 10) || 0;
      if (pct < 100 && !(window.SDB && window.SDB.fxReady)) showSite();
    }
  }, 12000);

  next();
})();
/* ==========================================================
   SUHAIL DUM BIRYANI - menu-data.js
   Restaurant details, settings and the menu (sample content).
   Edit this file to change prices, dishes and contact details.
   ========================================================== */
(function () {
  'use strict';

  var S = (window.SDB = window.SDB || {});

  /* ---------- Restaurant details (fill these in when the client gives real details) ---------- */
  S.CONFIG = {
    city: 'Tamil Nadu, India',
    address: '',          // full street address, e.g. '12 Main Road, Chennai'
    phone: '',            // e.g. '+91 98765 43210'
    email: '',            // e.g. 'hello@restaurant.com'
    hours: 'Daily, 11:00 AM to 11:00 PM (sample hours)',
    mapQuery: ''          // text used for the map, e.g. '12 Main Road, Chennai'
  };

  /* ---------- Pricing rules ---------- */
  S.SETTINGS = {
    GST_RATE: 0.05,
    DELIVERY_FEE: 40,
    FREE_DELIVERY_AT: 500,
    MAX_QTY: 20,
    STORAGE_KEY: 'sdb_cart_v1'
  };

  var U = function (id) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=700&q=75';
  };

  /* ---------- Menu (sample dishes and prices) ---------- */
  S.MENU = [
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

  S.ITEMS = {};
  S.MENU.forEach(function (m) { S.ITEMS[m.id] = m; });
})();
/* ==========================================================
   SUHAIL DUM BIRYANI - shop.js
   Navigation, menu, filters, cart, checkout demo, contact.
   ========================================================== */
(function () {
  'use strict';

  var S = window.SDB;
  if (!S || !S.MENU) { throw new Error('menu-data.js did not load'); }

  var CONFIG = S.CONFIG;
  var MENU = S.MENU;
  var ITEMS = S.ITEMS;
  var GST_RATE = S.SETTINGS.GST_RATE;
  var DELIVERY_FEE = S.SETTINGS.DELIVERY_FEE;
  var FREE_DELIVERY_AT = S.SETTINGS.FREE_DELIVERY_AT;
  var MAX_QTY = S.SETTINGS.MAX_QTY;
  var STORAGE_KEY = S.SETTINGS.STORAGE_KEY;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var INR = function (n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (err) { /* icons are optional */ }
    }
  }
  S.refreshIcons = refreshIcons;

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2200);
  }

  /* ---------- Cart state (saved in localStorage) ---------- */
  var cart = {};

  function loadCart() {
    try {
      var raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      Object.keys(raw).forEach(function (id) {
        var q = Math.floor(Number(raw[id]));
        if (ITEMS[id] && q >= 1) cart[id] = Math.min(q, MAX_QTY);
      });
    } catch (err) { cart = {}; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (err) { /* storage can be blocked */ }
  }
  function qtyOf(id) { return cart[id] || 0; }
  function cartCount() {
    return Object.keys(cart).reduce(function (n, id) { return n + cart[id]; }, 0);
  }
  function totals(orderType) {
    var subtotal = Object.keys(cart).reduce(function (s, id) { return s + ITEMS[id].price * cart[id]; }, 0);
    var gst = Math.round(subtotal * GST_RATE);
    var delivery = 0;
    if (subtotal > 0 && orderType !== 'pickup' && subtotal < FREE_DELIVERY_AT) delivery = DELIVERY_FEE;
    return { subtotal: subtotal, gst: gst, delivery: delivery, total: subtotal + gst + delivery };
  }

  /* ---------- Scroll lock and dialogs ---------- */
  var navToggle = $('#navToggle');
  var siteNav = $('#siteNav');
  var drawer = $('#cartDrawer');
  var backdrop = $('#backdrop');
  var modals = { checkout: $('#checkoutModal'), confirm: $('#confirmModal') };
  var lastFocus = null;

  function anyDialogOpen() {
    return drawer.classList.contains('open') ||
      modals.checkout.classList.contains('open') ||
      modals.confirm.classList.contains('open') ||
      siteNav.classList.contains('open');
  }
  function lockScroll(on) {
    document.body.classList.toggle('no-scroll', on);
    if (S.lenis) { if (on) S.lenis.stop(); else S.lenis.start(); }
  }

  function openNav() {
    siteNav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    lockScroll(true);
  }
  function closeNav() {
    siteNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (!anyDialogOpen()) lockScroll(false);
  }

  function scrollToTarget(target) {
    if (S.lenis) S.lenis.scrollTo(target, { duration: 1.4 });
    else target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  }
  S.scrollToTarget = scrollToTarget;

  function setupNav() {
    navToggle.addEventListener('click', function () {
      if (siteNav.classList.contains('open')) closeNav(); else openNav();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth >= 960 && siteNav.classList.contains('open')) closeNav();
    });
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        if (siteNav.classList.contains('open')) closeNav();
        scrollToTarget(target);
        history.replaceState(null, '', id);
      });
    });
    var header = $('#siteHeader');
    var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 40); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    backdrop.hidden = false;
    lockScroll(true);
    drawer.focus();
  }
  function closeCart(restore) {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    backdrop.hidden = true;
    if (!anyDialogOpen()) lockScroll(false);
    if (restore !== false && lastFocus) lastFocus.focus();
  }
  function openModal(el) {
    el.classList.add('open');
    el.setAttribute('aria-hidden', 'false');
    lockScroll(true);
    var card = $('.modal-card', el);
    if (card) card.focus();
  }
  function closeModal(el, restore) {
    el.classList.remove('open');
    el.setAttribute('aria-hidden', 'true');
    if (!anyDialogOpen()) lockScroll(false);
    if (restore !== false && lastFocus) lastFocus.focus();
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (modals.confirm.classList.contains('open')) closeModal(modals.confirm);
      else if (modals.checkout.classList.contains('open')) closeModal(modals.checkout);
      else if (drawer.classList.contains('open')) closeCart();
      else if (siteNav.classList.contains('open')) { closeNav(); navToggle.focus(); }
      return;
    }
    if (e.key !== 'Tab') return;
    var box = modals.confirm.classList.contains('open') ? modals.confirm
      : modals.checkout.classList.contains('open') ? modals.checkout
      : drawer.classList.contains('open') ? drawer : null;
    if (!box) return;
    var f = $$('a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', box)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0];
    var last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ---------- Image fallback (a broken photo never shows a broken icon) ---------- */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var holder = img.closest('.food-media, .story-visual, .dish-photo');
    if (holder) {
      holder.style.background = 'radial-gradient(circle at 50% 40%, rgba(212,175,55,0.22), #140e0c 70%)';
    }
    img.style.visibility = 'hidden';
  }, true);

  /* ---------- Menu rendering and filters ---------- */
  var menuGrid = $('#menuGrid');
  var activeFilter = 'all';

  function actionHtml(id) {
    var q = qtyOf(id);
    var name = esc(ITEMS[id].name);
    if (q === 0) {
      return '<button type="button" class="btn btn-gold btn-small" data-add="' + id + '" aria-label="Add ' + name + ' to cart">Add</button>';
    }
    return '<div class="qty" role="group" aria-label="Quantity of ' + name + '">' +
      '<button type="button" data-dec="' + id + '" aria-label="Decrease quantity of ' + name + '">\u2212</button>' +
      '<output aria-live="polite">' + q + '</output>' +
      '<button type="button" data-inc="' + id + '" aria-label="Increase quantity of ' + name + '">+</button></div>';
  }

  function cardHtml(m) {
    var diet = m.veg ? 'veg' : 'non-veg';
    var dietLabel = m.veg ? 'Vegetarian' : 'Non-vegetarian';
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
    var list = activeFilter === 'all' ? MENU : MENU.filter(function (m) { return m.cat === activeFilter; });
    menuGrid.innerHTML = list.map(cardHtml).join('');
    $('#resultCount').textContent = 'Showing ' + list.length + (list.length === 1 ? ' dish' : ' dishes');
    if (animate && window.gsap && !reduceMotion) {
      window.gsap.fromTo(menuGrid.children, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.05, ease: 'power3.out', clearProps: 'transform' });
    }
  }

  function setupFilters() {
    var buttons = $$('#filters .chip');
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.classList.contains('is-active') ? 'true' : 'false'); });
    $('#filters').addEventListener('click', function (e) {
      var btn = e.target.closest('.chip');
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      buttons.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      renderMenu(true);
    });
  }

  function syncMenuActions() {
    $$('.food-action').forEach(function (el) { el.innerHTML = actionHtml(el.dataset.for); });
  }

  /* ---------- Cart UI ---------- */
  function renderCart() {
    var ids = Object.keys(cart);
    var empty = ids.length === 0;
    $('#cartEmpty').hidden = !empty;
    $('#cartItems').hidden = empty;
    $('#cartSummary').hidden = empty;

    $('#cartItems').innerHTML = ids.map(function (id) {
      var m = ITEMS[id];
      var q = cart[id];
      var name = esc(m.name);
      return '<li class="cart-item"><img src="' + m.img + '" alt="" width="68" height="68" loading="lazy">' +
        '<div><p class="ci-name">' + name + '</p><p class="ci-price">' + INR(m.price) + ' each</p>' +
        '<div class="qty" role="group" aria-label="Quantity of ' + name + '">' +
        '<button type="button" data-dec="' + id + '" aria-label="Decrease quantity of ' + name + '">\u2212</button>' +
        '<output aria-live="polite">' + q + '</output>' +
        '<button type="button" data-inc="' + id + '" aria-label="Increase quantity of ' + name + '">+</button></div></div>' +
        '<div class="ci-side"><span class="ci-line">' + INR(m.price * q) + '</span>' +
        '<button type="button" class="ci-remove" data-remove="' + id + '" aria-label="Remove ' + name + ' from cart">Remove</button></div></li>';
    }).join('');

    var t = totals('delivery');
    $('#sumSubtotal').textContent = INR(t.subtotal);
    $('#sumGst').textContent = INR(t.gst);
    $('#sumDelivery').textContent = t.delivery === 0 ? 'Free' : INR(t.delivery);
    $('#sumTotal').textContent = INR(t.total);
    var hint = $('#deliveryHint');
    if (t.subtotal >= FREE_DELIVERY_AT) hint.textContent = 'Free delivery applied. Choose pickup at checkout if you prefer.';
    else if (t.subtotal > 0) hint.textContent = 'Add ' + INR(FREE_DELIVERY_AT - t.subtotal) + ' more for free delivery. Pickup has no delivery fee.';
    else hint.textContent = '';

    var countEl = $('#cartCount');
    var n = cartCount();
    countEl.textContent = n;
    countEl.classList.remove('bump');
    void countEl.offsetWidth;
    if (n > 0) countEl.classList.add('bump');
    $('#cartOpen').setAttribute('aria-label', 'Open cart, ' + n + (n === 1 ? ' item' : ' items'));
  }

  function changeQty(id, delta) {
    var q = Math.max(0, Math.min(MAX_QTY, qtyOf(id) + delta));
    if (q === 0) delete cart[id]; else cart[id] = q;
    saveCart();
  }

  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-add],[data-inc],[data-dec],[data-remove]');
    if (!t) return;
    var kind = t.hasAttribute('data-add') ? 'add' : t.hasAttribute('data-inc') ? 'inc' : t.hasAttribute('data-dec') ? 'dec' : 'remove';
    var id = t.dataset[kind];
    if (!ITEMS[id]) return;

    var inCart = !!t.closest('#cartDrawer');
    var inCard = !!t.closest('.food-card');
    var before = qtyOf(id);

    if (kind === 'add' || kind === 'inc') {
      if (before >= MAX_QTY) { toast('Maximum ' + MAX_QTY + ' per item'); return; }
      changeQty(id, 1);
      if (kind === 'add') toast(ITEMS[id].name + ' added to cart');
    } else if (kind === 'dec') {
      changeQty(id, -1);
    } else {
      delete cart[id];
      saveCart();
      toast(ITEMS[id].name + ' removed');
    }

    renderCart();
    syncMenuActions();

    if (inCart) {
      var again = $('#cartItems [data-' + (kind === 'remove' ? 'inc' : kind) + '="' + id + '"]');
      (again || $('#checkoutBtn') || $('#cartClose')).focus();
    } else if (inCard) {
      var sel = '.food-action[data-for="' + id + '"] ';
      var attr = qtyOf(id) > 0 ? (kind === 'dec' ? 'dec' : 'inc') : 'add';
      var next = $(sel + '[data-' + attr + ']') || $(sel + 'button');
      if (next) next.focus();
    }
  });

  /* ---------- Checkout (demo only, no payment) ---------- */
  var form = $('#checkoutForm');
  var fields = {
    name: { input: $('#custName'), error: $('#errName') },
    phone: { input: $('#custPhone'), error: $('#errPhone') },
    address: { input: $('#custAddress'), error: $('#errAddress') }
  };
  function orderType() {
    var r = form.querySelector('input[name="orderType"]:checked');
    return r ? r.value : 'delivery';
  }

  function summaryHtml(t) {
    var rows = Object.keys(cart).map(function (id) {
      return '<div class="sum-row"><span>' + cart[id] + ' \u00D7 ' + esc(ITEMS[id].name) + '</span><span>' + INR(ITEMS[id].price * cart[id]) + '</span></div>';
    }).join('');
    return rows +
      '<div class="sum-row"><span>Subtotal</span><span>' + INR(t.subtotal) + '</span></div>' +
      '<div class="sum-row"><span>GST (5%)</span><span>' + INR(t.gst) + '</span></div>' +
      '<div class="sum-row"><span>Delivery</span><span>' + (t.delivery === 0 ? 'Free' : INR(t.delivery)) + '</span></div>' +
      '<div class="sum-row total"><span>Total</span><span>' + INR(t.total) + '</span></div>';
  }

  function renderCheckoutSummary() {
    $('#checkoutSummary').innerHTML = summaryHtml(totals(orderType()));
  }

  function setError(key, msg) {
    var f = fields[key];
    var wrap = f.input.closest('.field');
    f.error.textContent = msg;
    wrap.classList.toggle('invalid', !!msg);
    if (msg) f.input.setAttribute('aria-invalid', 'true'); else f.input.removeAttribute('aria-invalid');
  }

  function toggleAddress() {
    var delivery = orderType() === 'delivery';
    $('#addressField').hidden = !delivery;
    if (!delivery) setError('address', '');
  }

  var validators = {
    name: function () {
      var v = fields.name.input.value.trim();
      if (v.length < 2) return 'Please enter your full name.';
      if (!/^[A-Za-z\u0B80-\u0BFF .'-]{2,60}$/.test(v)) return 'Use letters only in the name.';
      return '';
    },
    phone: function () {
      var v = fields.phone.input.value.replace(/[\s-]/g, '');
      v = v.replace(/^(\+91|91|0)(?=\d{10}$)/, '');
      if (!/^[6-9]\d{9}$/.test(v)) return 'Enter a valid 10-digit mobile number.';
      return '';
    },
    address: function () {
      if (orderType() !== 'delivery') return '';
      var v = fields.address.input.value.trim();
      if (v.length < 10) return 'Please enter your full delivery address (at least 10 characters).';
      return '';
    }
  };

  function validateField(key) {
    var msg = validators[key]();
    setError(key, msg);
    return !msg;
  }

  function makeOrderId() {
    var rand = '';
    if (window.crypto && window.crypto.getRandomValues) {
      var a = new Uint32Array(1);
      window.crypto.getRandomValues(a);
      rand = a[0].toString(36).toUpperCase().slice(0, 5);
    } else {
      rand = Math.random().toString(36).slice(2, 7).toUpperCase();
    }
    while (rand.length < 5) rand += '0';
    return 'SDB-' + rand;
  }

  function setupCheckout() {
    Object.keys(fields).forEach(function (key) {
      var f = fields[key];
      f.input.setAttribute('aria-describedby', f.error.id);
      f.input.addEventListener('blur', function () { validateField(key); });
      f.input.addEventListener('input', function () {
        if (f.input.closest('.field').classList.contains('invalid')) validateField(key);
      });
    });
    $$('input[name="orderType"]', form).forEach(function (r) {
      r.addEventListener('change', function () { toggleAddress(); renderCheckoutSummary(); });
    });

    $('#cartOpen').addEventListener('click', openCart);
    $('#cartClose').addEventListener('click', function () { closeCart(); });
    backdrop.addEventListener('click', function () { closeCart(); });
    $('#clearCart').addEventListener('click', function () {
      cart = {};
      saveCart();
      renderCart();
      syncMenuActions();
      toast('Cart cleared');
    });

    $('#checkoutBtn').addEventListener('click', function () {
      if (!cartCount()) return;
      closeCart(false);
      toggleAddress();
      renderCheckoutSummary();
      openModal(modals.checkout);
    });
    $('#checkoutClose').addEventListener('click', function () { closeModal(modals.checkout); });
    modals.checkout.addEventListener('click', function (e) { if (e.target === modals.checkout) closeModal(modals.checkout); });
    modals.confirm.addEventListener('click', function (e) { if (e.target === modals.confirm) closeModal(modals.confirm); });
    $('#confirmClose').addEventListener('click', function () {
      closeModal(modals.confirm, false);
      scrollToTarget($('#menu'));
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var keys = Object.keys(fields);
      var results = keys.map(function (k) { return validateField(k); });
      var bad = results.indexOf(false);
      if (bad !== -1) { fields[keys[bad]].input.focus(); return; }
      if (!cartCount()) { closeModal(modals.checkout); toast('Your cart is empty'); return; }

      var type = orderType();
      var t = totals(type);
      var name = fields.name.input.value.trim();
      var summary = summaryHtml(t);
      var orderId = makeOrderId();

      cart = {};
      saveCart();
      renderCart();
      syncMenuActions();
      form.reset();
      Object.keys(fields).forEach(function (k) { setError(k, ''); });

      $('#confirmId').textContent = orderId;
      $('#confirmMessage').textContent = 'Thank you, ' + name + '. This demo order was set up for ' + (type === 'delivery' ? 'delivery.' : 'pickup.');
      $('#confirmSummary').innerHTML = summary;
      closeModal(modals.checkout, false);
      openModal(modals.confirm);
    });
  }

  /* ---------- Contact and map ---------- */
  function renderContact() {
    var rows = [];
    rows.push(['map-pin', 'Location', esc(CONFIG.address || CONFIG.city)]);
    rows.push(['clock', 'Opening hours', esc(CONFIG.hours)]);
    if (CONFIG.phone) rows.push(['phone', 'Phone', '<a href="tel:' + esc(CONFIG.phone.replace(/[^+\d]/g, '')) + '">' + esc(CONFIG.phone) + '</a>']);
    if (CONFIG.email) rows.push(['mail', 'Email', '<a href="mailto:' + esc(CONFIG.email) + '">' + esc(CONFIG.email) + '</a>']);
    $('#contactList').innerHTML = rows.map(function (r) {
      return '<li><span class="c-icon"><i data-lucide="' + r[0] + '" aria-hidden="true"></i></span><div><h3>' + r[1] + '</h3><p>' + r[2] + '</p></div></li>';
    }).join('');

    var btn = $('#directionsBtn');
    var wrap = $('#mapWrap');
    if (CONFIG.mapQuery) {
      btn.href = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(CONFIG.mapQuery);
      wrap.innerHTML = '<iframe title="Map showing the restaurant location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=' + encodeURIComponent(CONFIG.mapQuery) + '&output=embed"></iframe>';
    } else {
      btn.hidden = true;
      wrap.innerHTML = '<div class="map-empty"><p>The map appears here once the restaurant address is added.</p></div>';
    }
  }

  /* ---------- Start the shop part ---------- */
  loadCart();
  setupNav();
  renderMenu(false);
  setupFilters();
  renderContact();
  renderCart();
  setupCheckout();
  refreshIcons();
  window.addEventListener('load', refreshIcons);
  S.shopReady = true;
})();
/* ==========================================================
   SUHAIL DUM BIRYANI - fx.js
   Visual effects: smooth scroll, loader, hero 3D pot,
   signature dish showcase, embers and scroll animations.
   ========================================================== */
(function () {
  'use strict';

  var S = window.SDB || (window.SDB = {});
  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof window.gsap !== 'undefined';
  var hasST = typeof window.ScrollTrigger !== 'undefined';
  var hasThree = typeof window.THREE !== 'undefined';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  var lenis = null;

  /* ---------- Smooth scroll ---------- */
  function setupSmoothScroll() {
    if (reduceMotion || typeof window.Lenis === 'undefined') return;
    lenis = new window.Lenis({ lerp: 0.1, smoothWheel: true });
    S.lenis = lenis;
    if (hasGsap && hasST) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      var raf = function (t) { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  /* ---------- Split section titles into characters ---------- */
  function splitTitles() {
    $$('.section-title.split').forEach(function (title) {
      var label = title.textContent.replace(/\s+/g, ' ').trim();
      title.setAttribute('aria-label', label);
      title.textContent = '';
      var words = label.split(' ');
      words.forEach(function (word, i) {
        var w = document.createElement('span');
        w.className = 'word';
        w.setAttribute('aria-hidden', 'true');
        w.style.display = 'inline-block';
        w.style.whiteSpace = 'nowrap';
        Array.prototype.forEach.call(word, function (ch) {
          var c = document.createElement('span');
          c.className = 'char';
          c.textContent = ch;
          w.appendChild(c);
        });
        title.appendChild(w);
        if (i < words.length - 1) title.appendChild(document.createTextNode(' '));
      });
    });
  }

  /* ---------- Hero 3D: copper handi with rice, steam and sparks ---------- */
  function initHero3D() {
    if (!hasThree) return null;
    var THREE = window.THREE;
    var canvas = $('#heroCanvas');
    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (err) { canvas.style.display = 'none'; return null; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);

    scene.add(new THREE.AmbientLight(0xffe2c0, 0.6));
    var keyLight = new THREE.PointLight(0xffc98a, 1.7, 50); keyLight.position.set(4, 6, 7); scene.add(keyLight);
    var rimLight = new THREE.PointLight(0xe0243a, 1.5, 50); rimLight.position.set(-6, 3, -3); scene.add(rimLight);
    var fillLight = new THREE.PointLight(0xd4af37, 1.0, 40); fillLight.position.set(-3, -1, 6); scene.add(fillLight);

    var group = new THREE.Group();
    scene.add(group);

    var profile = [[0, 0], [0.9, 0], [1.3, 0.18], [1.7, 0.75], [1.88, 1.35], [1.8, 1.9], [1.62, 2.12], [1.66, 2.22], [1.52, 2.26], [1.5, 2.1], [1.66, 1.85], [1.74, 1.35], [1.58, 0.8], [1.2, 0.3], [0.8, 0.12], [0, 0.12]]
      .map(function (p) { return new THREE.Vector2(p[0], p[1]); });
    var copper = new THREE.MeshPhongMaterial({ color: 0xb87333, specular: 0xffd9a0, shininess: 95, side: THREE.DoubleSide });
    var pot = new THREE.Mesh(new THREE.LatheGeometry(profile, 56), copper);
    group.add(pot);

    [-1, 1].forEach(function (dir) {
      var h = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.07, 12, 28, Math.PI), copper);
      h.position.set(dir * 1.82, 1.75, 0);
      h.rotation.z = dir * -Math.PI / 2;
      group.add(h);
    });

    var riceGeo = new THREE.SphereGeometry(1.55, 30, 20);
    var pos = riceGeo.attributes.position;
    var v = new THREE.Vector3();
    for (var i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      var d = 1 + 0.06 * Math.sin(v.x * 7) * Math.cos(v.z * 6) + 0.05 * Math.sin(v.y * 9 + v.x * 3);
      v.multiplyScalar(d);
      pos.setXYZ(i, v.x, v.y, v.z);
    }
    riceGeo.computeVertexNormals();
    var rice = new THREE.Mesh(riceGeo, new THREE.MeshPhongMaterial({ color: 0xe8c15a, flatShading: true, shininess: 12 }));
    rice.scale.set(1, 0.5, 1);
    rice.position.y = 2.0;
    group.add(rice);

    var bitColors = [0xc4161c, 0x3d8b3d, 0x8a5a22, 0xf1d98a];
    for (var b = 0; b < 44; b++) {
      var th = Math.random() * Math.PI * 2;
      var ph = Math.random() * 1.05;
      var bit = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.06 + Math.random() * 0.07, 0),
        new THREE.MeshPhongMaterial({ color: bitColors[b % bitColors.length], flatShading: true })
      );
      bit.position.set(1.55 * Math.sin(ph) * Math.cos(th), 2.0 + 0.8 * Math.cos(ph), 1.55 * Math.sin(ph) * Math.sin(th));
      group.add(bit);
    }

    // soft round texture for steam and sparks
    var tc = document.createElement('canvas');
    tc.width = 64; tc.height = 64;
    var tctx = tc.getContext('2d');
    var grad = tctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    tctx.fillStyle = grad;
    tctx.fillRect(0, 0, 64, 64);
    var smokeTex = new THREE.CanvasTexture(tc);

    function makeParticles(count, opts) {
      var geo = new THREE.BufferGeometry();
      var p = new Float32Array(count * 3);
      var c = new Float32Array(count * 3);
      var life = new Float32Array(count);
      var speed = new Float32Array(count);
      geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
      var mat = new THREE.PointsMaterial({ map: smokeTex, size: opts.size, transparent: true, depthWrite: false, vertexColors: true, blending: THREE.AdditiveBlending });
      group.add(new THREE.Points(geo, mat));
      function reset(k, initial) {
        var a = Math.random() * Math.PI * 2;
        var r = Math.random() * opts.radius;
        p[k * 3] = Math.cos(a) * r;
        p[k * 3 + 1] = opts.baseY + (initial ? Math.random() * opts.height : 0);
        p[k * 3 + 2] = Math.sin(a) * r;
        life[k] = initial ? Math.random() : 1;
        speed[k] = opts.speed * (0.6 + Math.random() * 0.8);
      }
      for (var k = 0; k < count; k++) reset(k, true);
      return {
        update: function (dt, t) {
          for (var n = 0; n < count; n++) {
            life[n] -= dt / opts.life;
            if (life[n] <= 0) reset(n, false);
            p[n * 3 + 1] += speed[n] * dt;
            p[n * 3] += Math.sin(t * 0.8 + n) * 0.18 * dt;
            var br = Math.sin(Math.PI * Math.max(0, life[n])) * opts.bright;
            c[n * 3] = br * opts.color[0];
            c[n * 3 + 1] = br * opts.color[1];
            c[n * 3 + 2] = br * opts.color[2];
          }
geo.attributes.position.needsUpdate = true;
          geo.attributes.color.needsUpdate = true;
        }
      };
    }
    var steam = makeParticles(38, { size: 1.7, radius: 1.1, baseY: 2.7, height: 2.2, speed: 0.55, life: 4.5, bright: 0.32, color: [1, 0.95, 0.9] });
    var sparks = makeParticles(60, { size: 0.16, radius: 2.4, baseY: 1.2, height: 3.2, speed: 0.9, life: 3.2, bright: 0.95, color: [1, 0.62, 0.2] });

    var state = { intro: (hasGsap && !reduceMotion) ? 0 : 1, portrait: false };
    var pointer = { x: 0, y: 0 };
    var tilt = { x: 0, y: 0 };
    var clock = new THREE.Clock();
    var visible = true;
    var lastW = 0;
    var lastH = 0;

    function draw(dt, t) {
      tilt.x += (pointer.x - tilt.x) * 0.05;
      tilt.y += (pointer.y - tilt.y) * 0.05;
      group.rotation.y = t * 0.28 + tilt.x * 0.5;
      group.rotation.x = tilt.y * 0.12;
      pot.position.y = Math.sin(t * 0.9) * 0.06;
      group.scale.setScalar(Math.max(0.0001, state.intro * (state.portrait ? 0.95 : 1.1)));
      steam.update(dt, t);
      sparks.update(dt, t);
      renderer.render(scene, camera);
    }

    function resize(force) {
      var w = canvas.clientWidth || window.innerWidth;
      var h = canvas.clientHeight || window.innerHeight;
      if (!force && w === lastW && Math.abs(h - lastH) < 160) return;
      lastW = w; lastH = h;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      state.portrait = w / h < 1.05;
      if (state.portrait) {
        camera.position.set(0, 2.2, 11.5);
        group.position.set(0, 0.8, 0);
      } else {
        camera.position.set(0, 1.4, 9.5);
        group.position.set(3.0, -1.5, 0);
      }
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      if (reduceMotion) draw(0, 0);
    }

    function frame() {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { clock.getDelta(); return; }
      var dt = Math.min(clock.getDelta(), 0.05);
      draw(dt, clock.elapsedTime);
    }

    window.addEventListener('pointermove', function (e) {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    }, { passive: true });
    window.addEventListener('resize', function () { resize(false); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) { visible = entries[0].isIntersecting; }).observe($('#home'));
    }
/* ---------- Embers behind the signature dish (2D canvas) ---------- */
  function initEmbers() {
    var canvas = $('#embersCanvas');
    if (!canvas || reduceMotion) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = 0, h = 0, running = false, last = 0;
    var parts = [];
    var COUNT = window.innerWidth < 700 ? 38 : 70;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function spawn(initial) {
      return {
        x: Math.random() * w,
        y: initial ? Math.random() * h : h + 10,
        r: 0.8 + Math.random() * 2.2,
        vy: 25 + Math.random() * 60,
        ph: Math.random() * 6.28,
        hue: 28 + Math.random() * 20
      };
    }
    function loop(ts) {
      if (!running) return;
      var dt = Math.min((ts - last) / 1000, 0.05);
      last = ts;
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < parts.length; i++) {
        var p = parts[i];
        p.y -= p.vy * dt;
        p.x += Math.sin(ts / 700 + p.ph) * 14 * dt;
        if (p.y < -10) { parts[i] = spawn(false); continue; }
        var a = Math.max(0, Math.min(1, p.y / h)) * (0.55 + 0.45 * Math.sin(ts / 180 + p.ph));
        ctx.beginPath();
        ctx.fillStyle = 'hsla(' + p.hue + ',100%,60%,' + a.toFixed(2) + ')';
        ctx.arc(p.x, p.y, p.r, 0, 6.283);
        ctx.fill();
      }
      requestAnimationFrame(loop);
    }
    resize();
    for (var i = 0; i < COUNT; i++) parts.push(spawn(true));
    window.addEventListener('resize', resize);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var on = entries[0].isIntersecting;
        if (on && !running) { running = true; last = performance.now(); requestAnimationFrame(loop); }
        if (!on) running = false;
      }).observe($('#stage'));
    }
  }

  /* ---------- Signature dish showcase (scroll-driven) ---------- */
  function setupShowcase() {
    var slides = $$('.dish-slide');
    var dots = $$('.dot');
    var n = slides.length;
    if (!n) return;
    var current = 0;

    function photo(s) { return $('.dish-photo', s); }
    function giant(s) { return $('.dish-giant', s); }
    function metaKids(s) { return Array.prototype.slice.call($('.dish-meta', s).children); }
    function parts(s) { return [photo(s), giant(s)].concat(metaKids(s)); }

    function updateDots() {
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === current);
        if (i === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
      });
    }

    function go(i) {
      if (i === current) return;
      var prev = slides[current];
      var next = slides[i];
      var dir = i > current ? 1 : -1;
      current = i;
      updateDots();

      if (!hasGsap || reduceMotion) {
        slides.forEach(function (s) { s.classList.toggle('is-active', s === next); });
        return;
      }
      var g = window.gsap;
      slides.forEach(function (s) {
        if (s !== prev && s !== next) { g.killTweensOf(parts(s)); s.classList.remove('is-active'); }
      });
      g.killTweensOf(parts(prev));
      g.to(parts(prev), { opacity: 0, duration: 0.35, ease: 'power2.in', onComplete: function () { if (slides[current] !== prev) prev.classList.remove('is-active'); } });

      next.classList.add('is-active');
      g.killTweensOf(parts(next));
      g.fromTo(photo(next), { opacity: 0, scale: 1.18, y: 50 * dir, rotate: -5 * dir }, { opacity: 1, scale: 1, y: 0, rotate: 0, duration: 1, ease: 'power3.out' });
      g.fromTo(giant(next), { opacity: 0, y: 90 * dir, scale: 1.06 }, { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: 0.08, ease: 'power4.out' });
      g.fromTo(metaKids(next), { opacity: 0, x: -30 }, { opacity: 1, x: 0, duration: 0.7, delay: 0.15, stagger: 0.07, ease: 'power3.out' });
    }

    var trigger = null;
    if (hasGsap && hasST && !reduceMotion) {
      trigger = window.ScrollTrigger.create({
        trigger: $('#signature'),
        start: 'top top',
        end: function () { return '+=' + Math.round(window.innerHeight * 0.85 * n); },
        pin: $('#stage'),
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (self) { go(Math.min(n - 1, Math.floor(self.progress * n))); }
      });
      window.gsap.to($$('.dish-photo img'), { y: -12, duration: 2.6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
      $('#stage').addEventListener('pointermove', function (e) {
        var x = (e.clientX / window.innerWidth - 0.5) * 2;
        window.gsap.to($$('.dish-giant'), { x: x * -18, duration: 0.8, ease: 'power2.out', overwrite: 'auto' });
      }, { passive: true });
    }

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () {
        if (trigger) {
          var y = trigger.start + ((i + 0.5) / n) * (trigger.end - trigger.start);
          if (lenis) lenis.scrollTo(y, { duration: 1.2 });
          else window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
        } else {
          go(i);
        }
      });
    });
    updateDots();
  }
/* ---------- Loader and intro ---------- */
  function hideLoaderNow() {
    var loader = $('#loader');
    if (loader) loader.style.display = 'none';
    document.body.classList.remove('is-loading');
  }
  S.hideLoaderNow = hideLoaderNow;

  function runLoader(onStart) {
    var g = window.gsap;
    var loader = $('#loader');
    var fill = $('#loaderFill');
    var count = $('#loaderCount');
    var counter = { v: 0 };
    if (lenis) lenis.stop();

    g.fromTo('.loader-title span', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power4.out' });
    g.fromTo('.loader-tag', { opacity: 0 }, { opacity: 1, duration: 1 });

    function render() { fill.style.width = counter.v + '%'; count.textContent = Math.round(counter.v); }

    var loaded = new Promise(function (resolve) {
      if (document.readyState === 'complete') resolve();
      else window.addEventListener('load', resolve, { once: true });
      setTimeout(resolve, 5000);
    });
    var first = new Promise(function (resolve) {
      g.to(counter, { v: 90, duration: 1.6, ease: 'power2.out', onUpdate: render, onComplete: resolve });
    });

    Promise.all([first, loaded]).then(function () {
      g.to(counter, {
        v: 100, duration: 0.5, ease: 'power1.out', onUpdate: render,
        onComplete: function () {
          var tl = g.timeline();
          tl.to('.loader-inner', { opacity: 0, scale: 1.08, duration: 0.5, ease: 'power2.in' });
          tl.to(loader, { yPercent: -100, duration: 0.9, ease: 'power4.inOut', onComplete: function () { loader.style.display = 'none'; } });
          tl.call(function () {
            document.body.classList.remove('is-loading');
            if (lenis) lenis.start();
            onStart();
          }, null, '-=0.5');
        }
      });
    });
  }

  function heroIntro() {
    var tl = window.gsap.timeline({ defaults: { ease: 'power4.out' } });
    tl.fromTo('.hero .line-inner', { opacity: 0, yPercent: 110 }, { opacity: 1, yPercent: 0, duration: 1.2, stagger: 0.15 })
      .fromTo('.hero .reveal', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, '-=0.7')
      .fromTo('.scroll-hint', { opacity: 0 }, { opacity: 1, duration: 1 }, '-=0.5');
  }

  function setupScrollAnimations() {
    var g = window.gsap;
    g.registerPlugin(window.ScrollTrigger);

    $$('.section-title.split').forEach(function (title) {
      var chars = title.querySelectorAll('.char');
      if (!chars.length) return;
      g.fromTo(chars, { opacity: 0, yPercent: 100 }, {
        opacity: 1, yPercent: 0, duration: 0.9, stagger: 0.03, ease: 'power4.out',
        scrollTrigger: { trigger: title, start: 'top 88%', once: true }
      });
    });

    window.ScrollTrigger.batch('.reveal-scroll', {
      start: 'top 90%',
      once: true,
      onEnter: function (batch) {
        g.fromTo(batch, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', clearProps: 'transform' });
      }
    });

    g.to('.hero-copy', {
      yPercent: -10, opacity: 0.25, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });

    window.addEventListener('load', function () { window.ScrollTrigger.refresh(); });
  }

  /* ---------- Start the effects ---------- */
  splitTitles();

  if (!hasGsap || !hasST || reduceMotion) {
    // Simple mode: everything is visible, no GSAP animations
    root.classList.remove('js');
    hideLoaderNow();
    var simpleHero = hasThree ? initHero3D() : null;
    if (simpleHero) simpleHero.start();
    setupShowcase();
    S.fxReady = true;
    return;
  }

  setupSmoothScroll();
  var hero3d = hasThree ? initHero3D() : null;
  setupScrollAnimations();
  setupShowcase();
  initEmbers();
  if (hero3d) hero3d.start();
  runLoader(function () {
    heroIntro();
    if (hero3d) hero3d.intro();
  });
  S.fxReady = true;
})();


    resize(true);
    return {
      start: function () { if (reduceMotion) { draw(0, 0); return; } requestAnimationFrame(frame); },
      intro: function () { if (hasGsap && !reduceMotion) window.gsap.to(state, { intro: 1, duration: 1.8, ease: 'power3.out' }); }
    };
  }

