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
