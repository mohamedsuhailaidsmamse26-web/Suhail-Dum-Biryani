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
    var copper = new THREE.MeshPhongMaterial({
  color: 0xbfc5cc,
  specular: 0xffffff,
  shininess: 150,
  metalness: 0.85,
  side: THREE.DoubleSide
});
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
      group.scale.setScalar(Math.max(0.0001, state.intro * (state.portrait ? 0.58 : 0.85)));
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
        group.position.set(0, 2.3, 0);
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

    resize(true);
    return {
      start: function () { if (reduceMotion) { draw(0, 0); return; } requestAnimationFrame(frame); },
      intro: function () { if (hasGsap && !reduceMotion) window.gsap.to(state, { intro: 1, duration: 1.8, ease: 'power3.out' }); }
    };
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
