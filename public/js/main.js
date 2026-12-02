// ZöldVonal Kert – frontend JavaScript
(() => {
  'use strict';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
  const huf = (n) => new Intl.NumberFormat('hu-HU').format(n) + ' Ft';
  const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  $('#year').textContent = new Date().getFullYear();

  /* ---------- Navigáció: árnyék görgetéskor, menü bezárása kattintás után ---------- */
  const nav = $('#mainNav');
  const backToTop = $('.back-to-top');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    backToTop.classList.toggle('show', window.scrollY > 600);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  $$('#navMenu .nav-link, #navMenu .btn').forEach((link) =>
    link.addEventListener('click', () => {
      const menu = $('#navMenu');
      if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
    })
  );

  /* ---------- Megjelenési animáció ---------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        revealObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  const observeReveal = (root = document) => $$('.reveal:not(.visible)', root).forEach((el) => revealObserver.observe(el));
  observeReveal();

  /* ---------- Számlálók ---------- */
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = Number(el.dataset.target);
      const start = performance.now();
      const duration = 1400;
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.6 });
  $$('.counter').forEach((el) => counterObserver.observe(el));

  /* ---------- Gépelő effekt a címben ---------- */
  const typed = $('.typed');
  if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const words = typed.dataset.words.split('|');
    let w = 0, c = words[0].length, deleting = true;
    const loop = () => {
      const word = words[w];
      typed.textContent = word.slice(0, c);
      if (deleting) {
        c--;
        if (c < 0) { deleting = false; w = (w + 1) % words.length; c = 0; }
      } else {
        c++;
        if (c > words[w].length) { deleting = true; return setTimeout(loop, 2200); }
      }
      setTimeout(loop, deleting ? 45 : 90);
    };
    setTimeout(loop, 2500);
  }

  /* ---------- Hulló levelek a heróban ---------- */
  const leaves = $('.hero-leaves');
  if (leaves && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    for (let i = 0; i < 14; i++) {
      const leaf = document.createElement('span');
      leaf.innerHTML = '<i class="bi bi-leaf' + (i % 2 ? '-fill' : '') + '"></i>';
      leaf.style.left = Math.random() * 100 + '%';
      leaf.style.fontSize = 0.8 + Math.random() * 1.2 + 'rem';
      leaf.style.animationDuration = 9 + Math.random() * 10 + 's';
      leaf.style.animationDelay = -Math.random() * 15 + 's';
      leaf.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
      leaves.appendChild(leaf);
    }
  }

  /* ---------- Előtte / utána csúszka ---------- */
  const compare = $('#compare');
  if (compare) {
    const range = $('.compare-range', compare);
    const update = () => compare.style.setProperty('--pos', range.value + '%');
    range.addEventListener('input', update);
    update();
  }

  /* ---------- Szolgáltatások betöltése a backendről ---------- */
  const fallbackServices = [
    { icon: 'bi-flower1', title: 'Fűnyírás', short: 'Egyenletes, rendezett gyep – fűgyűjtéssel, szegélyvágással.', features: ['Fűgyűjtés és szegélyvágás', 'Kis kertektől nagy telkekig', 'Egyszeri vagy rendszeres'], priceFrom: 9000, unit: 'alkalom' },
    { icon: 'bi-scissors', title: 'Sövénynyírás', short: 'Szép, egyenes formára nyírt sövény, bármilyen magasságban.', features: ['Oldal- és tetőnyírás', 'Formára vágás', 'Magas sövény is'], priceFrom: 700, unit: 'folyóméter' }
  ];

  const renderServices = (services) => {
    const grid = $('#servicesGrid');
    grid.innerHTML = services.map((s, i) => `
      <div class="col-md-6 col-lg-4 reveal ${i ? 'delay-' + Math.min(i, 3) : ''}">
        <article class="service-card">
          <div class="service-icon"><i class="bi ${escapeHtml(s.icon)}"></i></div>
          <h3 class="h4 fw-bold">${escapeHtml(s.title)}</h3>
          <p class="text-muted mb-0">${escapeHtml(s.short)}</p>
          <ul>${s.features.map((f) => `<li><i class="bi bi-check-lg"></i>${escapeHtml(f)}</li>`).join('')}</ul>
          <div class="d-flex justify-content-between align-items-center">
            <span class="service-price">${huf(s.priceFrom)}-tól <small>/ ${escapeHtml(s.unit)}</small></span>
            <a href="#kalkulator" class="btn btn-sm btn-accent rounded-pill px-3">Árazás</a>
          </div>
        </article>
      </div>`).join('');
    observeReveal(grid);
  };

  const applyCompany = (company) => {
    $$('[data-company]').forEach((el) => {
      const value = company[el.dataset.company];
      if (value) el.textContent = value;
    });
    $$('[data-company-link]').forEach((a) => {
      const key = a.dataset.companyLink;
      if (key === 'phone') a.href = 'tel:' + company.phone.replace(/[^\d+]/g, '');
      if (key === 'email') a.href = 'mailto:' + company.email;
    });
  };

  fetch('/api/services')
    .then((r) => (r.ok ? r.json() : Promise.reject(r)))
    .then((data) => {
      renderServices(data.services);
      applyCompany(data.company);
    })
    .catch(() => renderServices(fallbackServices));

  /* ---------- Árkalkulátor (POST /api/quote) ---------- */
  const quoteForm = $('#quoteForm');
  const quoteResult = $('#quoteResult');
  const quoteToContact = $('#quoteToContact');
  let lastQuote = null;
  let debounce;

  const readQuoteForm = () => ({
    lawnArea: quoteForm.lawnArea.value,
    tallGrass: quoteForm.tallGrass.checked,
    hedgeLength: quoteForm.hedgeLength.value,
    hedgeHeight: quoteForm.hedgeHeight.value,
    waste: quoteForm.waste.checked,
    frequency: quoteForm.frequency.value
  });

  const renderQuote = (q) => {
    if (!q.ok) {
      quoteResult.innerHTML = `<div class="quote-empty"><i class="bi bi-calculator"></i> ${escapeHtml(q.errors?.[0] || 'Add meg az adatokat az árhoz.')}</div>`;
      quoteToContact.classList.add('d-none');
      lastQuote = null;
      return;
    }
    lastQuote = q;
    const lines = q.items.map((i) => `<div class="quote-line"><span>${escapeHtml(i.label)}</span><span>${huf(i.amount)}</span></div>`).join('');
    const discount = q.discount
      ? `<div class="quote-line discount"><span>Rendszeres kedvezmény (-${Math.round(q.discountRate * 100)}%)</span><span>-${huf(q.discount)}</span></div>`
      : '';
    quoteResult.innerHTML = `
      ${lines}${discount}
      <div class="quote-total"><span class="fw-semibold">Tájékoztató ár / alkalom</span><strong>${huf(q.total)}</strong></div>
      <p class="quote-note">${escapeHtml(q.note)}</p>`;
    quoteResult.classList.remove('updated');
    void quoteResult.offsetWidth;
    quoteResult.classList.add('updated');
    quoteToContact.classList.remove('d-none');
  };

  const requestQuote = async () => {
    const body = readQuoteForm();
    if (!Number(body.lawnArea) && !Number(body.hedgeLength)) {
      return renderQuote({ ok: false });
    }
    try {
      const res = await fetch('/api/quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      renderQuote(await res.json());
    } catch {
      renderQuote({ ok: false, errors: ['A kalkulátor most nem érhető el, írj nekünk!'] });
    }
  };

  quoteForm.addEventListener('input', () => {
    clearTimeout(debounce);
    debounce = setTimeout(requestQuote, 300);
  });
  quoteForm.addEventListener('submit', (e) => { e.preventDefault(); requestQuote(); });

  // A kalkulált adatok átkerülnek az ajánlatkérő űrlapba
  quoteToContact.addEventListener('click', () => {
    if (!lastQuote) return;
    const f = readQuoteForm();
    const hasLawn = Number(f.lawnArea) > 0;
    const hasHedge = Number(f.hedgeLength) > 0;
    $('#cService').value = hasLawn && hasHedge ? 'mindketto' : hasLawn ? 'funyiras' : 'sovenynyiras';
    const freqText = { once: 'egyszeri', biweekly: 'kéthetente', weekly: 'hetente' }[f.frequency];
    $('#cMessage').value =
      lastQuote.items.map((i) => '• ' + i.label).join('\n') +
      `\n• Gyakoriság: ${freqText}\nKalkulált tájékoztató ár: ${huf(lastQuote.total)} / alkalom`;
  });

  /* ---------- Ajánlatkérő űrlap (POST /api/contact) ---------- */
  const contactForm = $('#contactForm');
  const alertBox = $('#contactAlert');
  const submitBtn = $('button[type="submit"]', contactForm);

  const showAlert = (type, text) => {
    alertBox.className = `alert alert-${type} mb-0`;
    alertBox.textContent = text;
  };

  const clearErrors = () => {
    $$('.is-invalid', contactForm).forEach((el) => el.classList.remove('is-invalid'));
    alertBox.className = 'alert d-none mb-0';
  };

  const showErrors = (errors) => {
    Object.entries(errors).forEach(([field, msg]) => {
      const input = contactForm.elements[field];
      const feedback = $(`[data-error="${field}"]`, contactForm);
      if (input) input.classList.add('is-invalid');
      if (feedback) feedback.textContent = msg;
    });
    const first = $('.is-invalid', contactForm);
    if (first) first.focus();
  };

  // Gyors kliens oldali ellenőrzés (a szerver is ellenőriz)
  const validateClient = (data) => {
    const errors = {};
    if (data.name.trim().length < 2) errors.name = 'Add meg a neved.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email.trim())) errors.email = 'Érvényes e-mail címet adj meg.';
    if (!data.service) errors.service = 'Válassz szolgáltatást.';
    if (data.message.trim().length < 5) errors.message = 'Írj pár szót a munkáról.';
    return errors;
  };

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    const data = Object.fromEntries(new FormData(contactForm));
    const clientErrors = validateClient(data);
    if (Object.keys(clientErrors).length) return showErrors(clientErrors);

    submitBtn.disabled = true;
    $('.spinner-border', submitBtn).classList.remove('d-none');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json();
      if (json.ok) {
        contactForm.reset();
        showAlert('success', json.message);
      } else if (json.errors && !Array.isArray(json.errors)) {
        showErrors(json.errors);
      } else {
        showAlert('danger', 'Hiba történt, próbáld újra később.');
      }
    } catch {
      showAlert('danger', 'Nem sikerült elküldeni. Ellenőrizd az internetkapcsolatot, vagy hívj minket!');
    } finally {
      submitBtn.disabled = false;
      $('.spinner-border', submitBtn).classList.add('d-none');
    }
  });

  ['input', 'change'].forEach((evt) =>
    contactForm.addEventListener(evt, (e) => e.target.classList.remove('is-invalid'))
  );
})();
