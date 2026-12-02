(() => {
  const C = CONFIG;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const wa = msg => `https://wa.me/${C.contacto.whatsapp}?text=${encodeURIComponent(msg)}`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // colores y textos desde CONFIG
  Object.entries(C.colores).forEach(([k, v]) => document.documentElement.style.setProperty('--' + k, v));
  $$('[data-cfg]').forEach(e => { e.textContent = e.dataset.cfg.split('.').reduce((o, k) => o[k], C); });
  $('#year').textContent = new Date().getFullYear();

  // íconos
  const ICONS = {
    ladrillos: '<path d="M3 5h18v4H3zM3 9h18v5H3zM3 14h18v5H3z"/><path d="M9 5v4M15 9v5M9 14v5"/>',
    rayo: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    gota: '<path d="M12 3s6 6.500 6 11a6 6 0 0 1-12 0c0-4.500 6-11 6-11z"/>',
    rodillo: '<rect x="4" y="3" width="14" height="6" rx="2"/><path d="M18 6h2v5h-8v3"/><rect x="10" y="14" width="4" height="7" rx="1.500"/>',
    capas: '<path d="m3 9 9-5 9 5-9 5z"/><path d="m3 14 9 5 9-5"/>',
    chat: '<path d="M20 11.500a8 8 0 0 1-11.800 7L4 20l1.500-4.200A8 8 0 1 1 20 11.500z"/>',
    reloj: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>',
  };
  const svg = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;
  $$('[data-ico]').forEach(e => { e.innerHTML = svg(e.dataset.ico); });

  // servicios
  $('#cards').innerHTML = C.servicios.map((s, i) => `
    <article class="card rv" style="--d:${i * .08}s">
      <i class="ic">${svg(s.icono)}</i>
      <h3>${s.nombre}</h3>
      <p class="det">${s.detalle}</p>
      <p>${s.texto}</p>
      <a class="more js-wa" data-msg="¡Hola! Quiero pedir presupuesto de ${s.nombre.toLowerCase()}.">Pedir presupuesto →</a>
    </article>`).join('');

  // galería
  $('#track').innerHTML = C.obras.map(o => `
    <figure class="slide">
      <img src="${o.img}" width="${o.w}" height="${o.h}" loading="lazy" alt="${o.titulo} — ${o.tag}">
      <figcaption><small>${o.tag}</small><b>${o.titulo}</b></figcaption>
    </figure>`).join('');

  // pasos y cifras
  $('#steps').innerHTML = C.pasos.map((p, i) => `<li class="rv" style="--d:${i * .1}s"><h3>${p.titulo}</h3><p>${p.texto}</p></li>`).join('');
  $('#nums').innerHTML = C.cifras.map(c => `<div class="rv"><b data-n="${c.n}" data-s="${c.sufijo}">0${c.sufijo}</b><span>${c.texto}</span></div>`).join('');

  // formulario
  const opciones = [...C.servicios.map(s => s.nombre), 'Otro / no sé bien qué necesito'];
  $('#servicio').innerHTML = opciones.map(o => `<option>${o}</option>`).join('');
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target, v = n => f[n].value.trim();
    let ok = true;
    ['nombre', 'localidad'].forEach(n => { const bad = !v(n); f[n].classList.toggle('err', bad); if (bad) ok = false; });
    if (!ok) return f.querySelector('.err').focus();
    const msg = `¡Hola! Quiero pedir un presupuesto.\n• Nombre: ${v('nombre')}\n• Localidad: ${v('localidad')}\n• Necesito: ${f.servicio.value}` + (v('detalle') ? `\n• Detalle: ${v('detalle')}` : '');
    window.open(wa(msg), '_blank', 'noopener');
  });

  // redes (solo si existen)
  $('#soc').innerHTML = [['Facebook', C.contacto.facebook], ['Instagram', C.contacto.instagram]]
    .filter(([, u]) => u).map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${n}</a>`).join('');

  // links de WhatsApp
  $$('.js-wa').forEach(a => { a.href = wa(a.dataset.msg || C.contacto.mensajeWhatsapp); a.target = '_blank'; a.rel = 'noopener'; });

  // datos estructurados
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org', '@type': C.seo.tipoSchema, name: C.negocio.nombre,
    description: C.seo.descripcion, telephone: C.contacto.telefono, areaServed: C.negocio.zona,
    openingHours: 'Mo-Su 00:00-23:59', url: location.href.split('#')[0],
    ...(C.contacto.direccion && { address: C.contacto.direccion }),
    sameAs: [C.contacto.facebook, C.contacto.instagram].filter(Boolean),
  });
  document.head.appendChild(ld);

  // menú
  const nav = $('#nav'), menu = $('#menu'), burger = $('#burger');
  const toggle = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
  burger.onclick = () => toggle(!menu.classList.contains('open'));
  $$('a', menu).forEach(a => a.addEventListener('click', () => toggle(false)));
  addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });

  // entrada al hacer scroll + contadores
  const countUp = el => {
    const n = +el.dataset.n, s = el.dataset.s, t0 = performance.now();
    const tick = t => { const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s; if (p < 1) requestAnimationFrame(tick); };
    reduce ? (el.textContent = n + s) : requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in');
    $$('[data-n]', e.target).forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: .15 });
  $$('.rv').forEach(e => io.observe(e));

  // inclinación 3D de las tarjetas (solo con mouse)
  if (matchMedia('(hover:hover)').matches && !reduce) {
    $$('.card').forEach(c => {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-6px)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  // carrusel
  const track = $('#track'), bar = $('#bar');
  const step = () => (track.firstElementChild?.offsetWidth || 300) + 20;
  $('#prev').onclick = () => track.scrollBy({ left: -step(), behavior: 'smooth' });
  $('#next').onclick = () => track.scrollBy({ left: step(), behavior: 'smooth' });
  const prog = () => {
    const max = track.scrollWidth - track.clientWidth, p = max > 0 ? track.scrollLeft / max : 1;
    bar.style.width = (30 + p * 70) + '%';
  };
  track.addEventListener('scroll', prog, { passive: true }); prog();
  let drag = null;
  track.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') drag = { x: e.clientX, l: track.scrollLeft }; });
  addEventListener('pointermove', e => { if (drag) { track.style.scrollSnapType = 'none'; track.scrollLeft = drag.l - (e.clientX - drag.x); } });
  addEventListener('pointerup', () => { if (drag) { drag = null; track.style.scrollSnapType = ''; } });

  // casa 3D
  const house = $('#house'), stage = $('#stage');
  const W = 210, D = 150, B = 110, H = 72, OV = 16, T = 14;
  const make = (cls, w, h, tr, parent = house) => {
    const e = document.createElement('i');
    e.className = cls;
    e.style.cssText = `width:${w}px;height:${h}px;margin:${-h / 2}px 0 0 ${-w / 2}px;transform:${tr}`;
    parent.appendChild(e);
  };
  const box = (cls, w, h, d, x, y, z) => {
    const g = document.createElement('b');
    g.style.transform = `translate3d(${x}px,${y}px,${z}px)`;
    house.appendChild(g);
    [['f', w, h, `translateZ(${d / 2}px)`], ['k', w, h, `rotateY(180deg) translateZ(${d / 2}px)`],
     ['r', d, h, `rotateY(90deg) translateZ(${w / 2}px)`], ['l', d, h, `rotateY(-90deg) translateZ(${w / 2}px)`],
     ['t', w, d, `rotateX(90deg) translateZ(${h / 2}px)`], ['u', w, d, `rotateX(-90deg) translateZ(${h / 2}px)`]
    ].forEach(([n, a, b, t]) => make(`${cls} ${n}`, a, b, t, g));
  };
  box('slab', 252, T, 192, 0, B / 2 + T / 2, 0);
  box('wall', W, B, D, 0, 0, 0);
  const th = Math.atan(H / (W / 2)), run = W / 2 + OV, L = run / Math.cos(th), cy = -B / 2 - H + (run / 2) * Math.tan(th);
  make('roof r1', L, D + 2 * OV, `translate3d(${run / 2}px,${cy}px,0) rotateZ(${th}rad) rotateX(90deg)`);
  make('roof r2', L, D + 2 * OV, `translate3d(${-run / 2}px,${cy}px,0) rotateZ(${-th}rad) rotateX(90deg)`);
  const gy = -B / 2 - H / 2;
  make('gable f', W, H, `translate3d(0,${gy}px,${D / 2}px)`);
  make('gable k', W, H, `translate3d(0,${gy}px,0) rotateY(180deg) translateZ(${D / 2}px)`);
  make('door f', 44, 74, `translate3d(-48px,${B / 2 - 37}px,${D / 2 + .6}px)`);
  make('win f', 46, 38, `translate3d(46px,-8px,${D / 2 + .6}px)`);
  make('win f round', 26, 26, `translate3d(0,${gy + 14}px,${D / 2 + .6}px)`);
  [-34, 34].forEach(z => {
    make('win r', 40, 34, `translate3d(${W / 2 + .6}px,-8px,${z}px) rotateY(90deg)`);
    make('win l', 40, 34, `translate3d(${-W / 2 - .6}px,-8px,${z}px) rotateY(-90deg)`);
  });
  make('win k', 46, 38, `translate3d(0,-8px,0) rotateY(180deg) translateZ(${D / 2 + .6}px)`);
  make('glow', 400, 400, `translate3d(0,${B / 2 + T + 1}px,0) rotateX(90deg)`);

  let ry = -32, dragging = false, last = 0, visible = true, resumeAt = 0, s = 1;
  const fit = () => { s = Math.min(1.1, stage.clientWidth / 440); };
  const draw = () => { house.style.transform = `rotateX(-17deg) rotateY(${ry}deg) scale(${s})`; };
  fit(); draw(); addEventListener('resize', () => { fit(); draw(); });
  const scene = $('#scene');
  scene.addEventListener('pointerdown', e => { dragging = true; last = e.clientX; scene.setPointerCapture(e.pointerId); });
  scene.addEventListener('pointermove', e => { if (dragging) { ry += (e.clientX - last) * .6; last = e.clientX; draw(); } });
  const stop = () => { dragging = false; resumeAt = performance.now() + 1500; };
  scene.addEventListener('pointerup', stop); scene.addEventListener('pointercancel', stop);
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(stage);
  if (!reduce) (function spin(t) {
    if (visible && !dragging && t > resumeAt) { ry += .28; draw(); }
    requestAnimationFrame(spin);
  })(0);
  $$('.modes button').forEach(b => b.addEventListener('click', () => {
    $$('.modes button').forEach(x => x.classList.toggle('on', x === b));
    house.className = 'house ' + b.dataset.mode;
  }));
})();
