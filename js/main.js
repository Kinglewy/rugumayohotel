/* Rugumayo Hotel — shared script for every page */
{
  /* ================= Settings (edit here) ================= */
  const HOTEL_EMAIL = 'rugumayohotel@gmail.com';       // reservation requests are emailed here
  const WHATSAPP = '256750808535';                      // WhatsApp number, international format
  const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + HOTEL_EMAIL;

  const ROOMS = [
    { name: 'Standard Room', badge: 'Great value', imgs: ['room-standard.jpg', 'room-2.jpg', 'room-door.jpg', 'bathroom-3.jpg'],
      text: 'A bright, peaceful room with a comfortable double bed, a writing desk and a private bathroom. Ideal for solo travellers and short stays.',
      tags: ['Double bed', 'Ensuite', 'Desk', 'Mosquito net'] },
    { name: 'Deluxe Room', badge: 'Most popular', imgs: ['room-deluxe.jpg', 'room-3.jpg', 'room-executive.jpg', 'bathroom.jpg'],
      text: 'More space and a generous bed dressed in crisp white linen. Perfect for couples and longer stays.',
      tags: ['Queen bed', 'Ensuite', 'Extra space', 'Mosquito net'] },
    { name: 'Executive Room', badge: 'Our finest', imgs: ['room-ensuite.jpg', 'room-4.jpg', 'bathroom-2.jpg', 'room-door.jpg'],
      text: 'Calm, elegant finishes and a walk-in shower behind glass, for guests who want a little more.',
      tags: ['Large bed', 'Glass shower', 'Premium linen', 'Mosquito net'] }
  ];
  const HIGHLIGHTS = [
    ['pin', 'Central location', 'Kyenjojo Town, off Kampala Road'],
    ['bed', 'Ensuite rooms', 'Private bathroom in every room'],
    ['food', 'Restaurant & bar', 'Meals and drinks on site'],
    ['shield', 'Secure & gated', 'Parking inside the compound']
  ];
  const AMENITIES = [
    ['bed', 'Comfortable bed', 'Fresh white linen and pillows'],
    ['bath', 'Private bathroom', 'Shower, sink and toilet'],
    ['net', 'Mosquito net', 'Sleep easy all night'],
    ['desk', 'Tiled floors', 'Bright, clean and cool'],
    ['food', 'Meals on site', 'Restaurant and bar downstairs'],
    ['shield', 'Secure compound', 'Gated, with parking'],
    ['bell', 'Friendly reception', 'Help whenever you need it'],
    ['pin', 'Easy to reach', 'In town, off Kampala Road']
  ];
  const GALLERY = [
    ['exterior.jpg', 'The hotel', 'Outside'], ['room-deluxe.jpg', 'Deluxe room', 'Rooms'], ['restaurant.jpg', 'Restaurant', 'Dining'],
    ['hall.jpg', 'Events hall', 'Events'], ['gate.jpg', 'Our gateway', 'Outside'], ['room-standard.jpg', 'Standard room', 'Rooms'],
    ['reception.jpg', 'Reception and bar', 'Dining'], ['room-ensuite.jpg', 'Room with ensuite', 'Rooms'], ['bathroom.jpg', 'Ensuite bathroom', 'Rooms'],
    ['exterior-side.jpg', 'Front compound', 'Outside'], ['room-executive.jpg', 'Made-up bed', 'Rooms'], ['restaurant-2.jpg', 'Dining area', 'Dining'],
    ['hall-2.jpg', 'Events hall', 'Events'], ['room-door.jpg', 'Room interior', 'Rooms'], ['gate-2.jpg', 'Entrance', 'Outside'],
    ['room-2.jpg', 'Bedroom', 'Rooms'], ['bathroom-2.jpg', 'Shower and sink', 'Rooms'], ['room-3.jpg', 'Fresh linen', 'Rooms'],
    ['gate-3.jpg', 'Hotel sign', 'Outside'], ['room-4.jpg', 'Room and bathroom', 'Rooms'], ['bathroom-3.jpg', 'Bathroom', 'Rooms']
  ];
  const ICONS = {
    pin: '<path d="M12 22s7-6.3 7-12a7 7 0 0 0-14 0c0 5.7 7 12 7 12Z"/><circle cx="12" cy="10" r="2.5"/>',
    bed: '<path d="M3 19V6m0 8h18v5M3 14v-3h7a3 3 0 0 1 3 3m8 0v-1a3 3 0 0 0-3-3h-5"/>',
    food: '<path d="M7 2v20M4 2v6a3 3 0 0 0 6 0V2m7 20V2c-2 1-3 4-3 8h3"/>',
    shield: '<path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Zm2-1V6a2 2 0 0 1 4 0"/><path d="M7 20l-1 2m11-2 1 2"/>',
    net: '<path d="M12 3v3M5 21c0-8 3-15 7-15s7 7 7 15M8 21c0-6 1.5-11 4-11s4 5 4 11"/>',
    desk: '<rect x="4" y="4" width="16" height="16" rx="1"/><path d="M4 12h16M12 4v16"/>',
    bell: '<path d="M4 18h16M5 18a7 7 0 0 1 14 0M12 8V6m-2 0h4"/>'
  };

  /* ================= Helpers ================= */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[k]}</svg>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = { get: k => { try { return sessionStorage.getItem(k); } catch (_) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (_) {} } };
  const openDlg = d => { if (d.showModal) d.showModal(); else d.setAttribute('open', ''); };
  const closeDlg = d => { if (d.close) d.close(); else d.removeAttribute('open'); };

  /* ================= Intro loader (first visit only) ================= */
  const loader = $('#loader');
  if (loader) {
    if (store.get('rh-seen') || reduced) loader.remove();
    else {
      store.set('rh-seen', '1');
      const done = () => { loader.classList.add('done'); setTimeout(() => loader.remove(), 1200); };
      if (document.readyState === 'complete') setTimeout(done, 700); else addEventListener('load', () => setTimeout(done, 500));
      setTimeout(done, 2500);
    }
  }

  /* ================= Split headline into animated words ================= */
  $$('.split').forEach(h => {
    let i = 0;
    h.innerHTML = h.innerHTML.split(/(<br\s*\/?>)/i).map(part => /^<br/i.test(part) ? part :
      part.split(/\s+/).filter(Boolean).map(w => `<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')).join('');
  });

  /* ================= Page-leave transition ================= */
  if (!('startViewTransition' in document) && !reduced) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a || a.target || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html$/.test(url.pathname) || url.pathname === location.pathname) return;
      e.preventDefault(); document.body.classList.add('leaving');
      setTimeout(() => { location.href = a.href; }, 280);
    });
    addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });
  }

  /* ================= Nav ================= */
  const nav = $('#nav'), burger = $('#burger');
  const setMenu = o => { nav.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'Close menu' : 'Open menu'); };
  burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  document.addEventListener('click', e => { if (!nav.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  /* ================= Scroll: nav state, back-to-top ring, parallax ================= */
  const totop = $('#totop'), ring = $('#totop-bar'), CIRC = 2 * Math.PI * 25;
  const para = $$('[data-parallax]');
  let lastY = scrollY, ticking = false;
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 400 && !nav.classList.contains('open'));
    lastY = y;
    totop.classList.toggle('show', y > 500);
    ring.style.strokeDashoffset = CIRC * (1 - (max > 0 ? Math.min(y / max, 1) : 0));
    if (!reduced) para.forEach(img => { if (y < innerHeight * 1.2) img.style.translate = `0 ${y * 0.18}px`; });
    ticking = false;
  };
  ring.style.strokeDasharray = CIRC;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();
  totop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    $('.brand').focus({ preventScroll: true });
  });

  /* ================= Render content ================= */
  const hl = $('#hl');
  if (hl) hl.innerHTML = HIGHLIGHTS.map(([i, t, d], k) => `<li class="rv" style="--d:${k * .08}s"><span class="ic">${svg(i)}</span><span><b>${t}</b>${d}</span></li>`).join('');

  const roomCards = $('#room-cards');
  if (roomCards) roomCards.innerHTML = ROOMS.map((r, k) => `
    <article class="room rv" style="--d:${k * .12}s">
      <div class="room-pic"><img src="images/${r.imgs[0]}" alt="${r.name}" loading="lazy"><span class="badge">${r.badge}</span></div>
      <h3>${r.name}</h3>
      <p>${r.text}</p>
      <ul class="tags">${r.tags.map(t => `<li>${t}</li>`).join('')}</ul>
      <div class="room-foot"><span class="rate"><b>Rates on request</b>Ask reception for prices</span><a class="btn btn-dark btn-sm" href="contact.html?room=${encodeURIComponent(r.name)}#reserve">Reserve</a></div>
    </article>`).join('');

  const details = $('#room-details');
  if (details) {
    details.innerHTML = ROOMS.map((r, k) => `
      <article class="rdetail" id="${r.name.split(' ')[0].toLowerCase()}">
        <div class="rd-media">
          <div class="rd-main rv-img"><img src="images/${r.imgs[0]}" alt="${r.name}" loading="lazy"></div>
          <div class="rd-thumbs">${r.imgs.map((f, j) => `<button type="button" aria-pressed="${j === 0}" aria-label="Show photo ${j + 1} of ${r.name}" data-src="images/${f}"><img src="images/${f}" alt="" loading="lazy"></button>`).join('')}</div>
        </div>
        <div>
          <p class="rd-num rv">0${k + 1}</p>
          <p class="eyebrow rv">${r.badge}</p>
          <h2 class="rv" style="--d:.1s">${r.name}</h2>
          <p class="rv" style="--d:.2s">${r.text}</p>
          <ul class="feat">${r.tags.concat(['Private bathroom', 'Tiled floors']).filter((v, i, a) => a.indexOf(v) === i).map((t, j) => `<li class="rv" style="--d:${.25 + j * .05}s">${t}</li>`).join('')}</ul>
          <div class="rv" style="--d:.4s;display:flex;gap:12px;flex-wrap:wrap;align-items:center">
            <a class="btn btn-red" href="contact.html?room=${encodeURIComponent(r.name)}#reserve">Reserve this room</a>
            <span class="rate"><b>Rates on request</b>Call 0750 808535</span>
          </div>
        </div>
      </article>`).join('');
    details.addEventListener('click', e => {
      const b = e.target.closest('.rd-thumbs button'); if (!b) return;
      const main = b.closest('.rd-media').querySelector('.rd-main img');
      main.style.opacity = 0;
      setTimeout(() => { main.src = b.dataset.src; main.style.opacity = 1; }, 200);
      $$('button', b.parentElement).forEach(x => x.setAttribute('aria-pressed', x === b));
    });
  }

  const amen = $('#amen');
  if (amen) amen.innerHTML = AMENITIES.map(([i, t, d], k) => `<li class="rv" style="--d:${(k % 4) * .08}s"><span class="ic">${svg(i)}</span><b>${t}</b><span>${d}</span></li>`).join('');

  /* ================= Gallery + lightbox ================= */
  const grid = $('#g-grid');
  let shown = GALLERY;
  const drawGallery = cat => {
    const limit = +grid.dataset.limit || Infinity;
    shown = (cat === 'All' ? GALLERY : GALLERY.filter(g => g[2] === cat)).slice(0, limit);
    grid.innerHTML = shown.map(([f, c], i) => `<button type="button" data-i="${i}" data-cap="${esc(c)}" style="--i:${i}" aria-label="View photo: ${esc(c)}"><img src="images/${f}" alt="${esc(c)}" loading="lazy"></button>`).join('');
  };
  if (grid) {
    drawGallery('All');
    const chips = $('#chips');
    if (chips) {
      const cats = ['All', ...new Set(GALLERY.map(g => g[2]))];
      chips.innerHTML = cats.map((c, i) => `<button type="button" class="chip" role="tab" aria-selected="${i === 0}" data-cat="${c}">${c}<small>${c === 'All' ? GALLERY.length : GALLERY.filter(g => g[2] === c).length}</small></button>`).join('');
      chips.addEventListener('click', e => {
        const b = e.target.closest('.chip'); if (!b) return;
        $$('.chip', chips).forEach(c => c.setAttribute('aria-selected', c === b));
        drawGallery(b.dataset.cat);
      });
    }
    const lb = $('#lb'); let cur = 0;
    const show = i => { cur = (i + shown.length) % shown.length; const im = $('#lb-img'); im.src = 'images/' + shown[cur][0]; im.alt = shown[cur][1]; im.style.animation = 'none'; im.offsetWidth; im.style.animation = ''; $('#lb-cap').textContent = `${shown[cur][1]}  ·  ${cur + 1} / ${shown.length}`; };
    grid.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { show(+b.dataset.i); openDlg(lb); } });
    $('#lb-x').addEventListener('click', () => closeDlg(lb));
    $('#lb-p').addEventListener('click', () => show(cur - 1));
    $('#lb-n').addEventListener('click', () => show(cur + 1));
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); });
    let sx = 0;
    lb.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  }
  $$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) closeDlg(d); }));

  /* Video dialog */
  const vd = $('#vdlg'), vv = $('#vdlg-video');
  $$('[data-video]').forEach(b => b.addEventListener('click', () => { openDlg(vd); vv.play().catch(() => {}); }));
  $('#vdlg-x').addEventListener('click', () => closeDlg(vd));
  vd.addEventListener('close', () => vv.pause());

  /* ================= Dates ================= */
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const addDays = (v, n) => { const d = new Date(v + 'T00:00'); d.setDate(d.getDate() + n); return iso(d); };
  const today = iso(new Date());
  const validDate = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && v >= today;
  const fmt = v => new Date(v + 'T00:00').toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  const pairDates = (a, b, onChange) => {
    a.min = today; if (!validDate(a.value)) a.value = today;
    b.min = addDays(a.value, 1); if (!(b.value > a.value)) b.value = addDays(a.value, 1);
    a.addEventListener('change', () => { b.min = addDays(a.value, 1); if (b.value <= a.value) b.value = addDays(a.value, 1); onChange && onChange(); });
    b.addEventListener('change', () => onChange && onChange());
  };
  if ($('#quick')) pairDates($('#q-in'), $('#q-out'));

  /* ================= Reservation form ================= */
  const form = $('#res-form');
  if (form) {
    const fIn = $('#f-in'), fOut = $('#f-out'), status = $('#f-status'), success = $('#success');
    const params = new URLSearchParams(location.search);
    const typeOf = () => form.elements.type.value;
    const LABELS = { room: 'Room booking', event: 'Event enquiry', table: 'Table booking', other: 'General question' };

    // prefill from links / home quick search
    if (['room', 'event', 'table', 'other'].includes(params.get('type'))) form.elements.type.value = params.get('type');
    if (validDate(params.get('checkin'))) fIn.value = params.get('checkin');
    if (params.get('checkout') > (fIn.value || today)) fOut.value = params.get('checkout');
    if (params.get('guests')) $('#f-guests').value = params.get('guests').slice(0, 40);
    const pr = params.get('room');
    if (pr && ROOMS.some(r => r.name === pr)) $('#f-room').value = pr;

    const nightsTxt = () => {
      const n = Math.round((new Date(fOut.value + 'T00:00') - new Date(fIn.value + 'T00:00')) / 864e5);
      return n > 0 ? `${n} night${n === 1 ? '' : 's'}` : '';
    };
    const refresh = () => {
      const t = typeOf();
      $$('[data-show]', form).forEach(el => { el.hidden = !el.dataset.show.split(' ').includes(t); });
      $('[data-lbl-in]', form).textContent = t === 'room' ? 'Check in' : t === 'event' ? 'Event date' : 'Date';
      $('#nights').textContent = t === 'room' && nightsTxt() ? `${fmt(fIn.value)}  →  ${fmt(fOut.value)}  ·  ${nightsTxt()}` : '';
      $('#f-send span').textContent = t === 'other' ? 'Send message' : 'Send reservation request';
    };
    pairDates(fIn, fOut, refresh);
    form.addEventListener('change', e => { if (e.target.name === 'type') refresh(); });
    refresh();

    const setErr = (input, msg) => {
      const lab = input.closest('label'); lab.classList.toggle('invalid', !!msg);
      const er = $('.err', lab); if (er) er.textContent = msg || '';
    };
    const validate = () => {
      const t = typeOf(); let first = null;
      const check = (el, msg) => { setErr(el, msg); if (msg && !first) first = el; };
      const name = $('#f-name').value.trim(), phone = $('#f-phone').value.replace(/[^\d+]/g, ''), email = $('#f-email').value.trim();
      check($('#f-name'), name.length < 2 ? 'Please enter your name.' : '');
      check($('#f-phone'), phone.replace(/\D/g, '').length < 9 ? 'Please enter a phone number we can call.' : '');
      check($('#f-email'), email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'That email address looks incomplete.' : '');
      if (t !== 'other') check(fIn, !validDate(fIn.value) ? 'Please choose a date from today onwards.' : '');
      if (t === 'room') check(fOut, !(fOut.value > fIn.value) ? 'Check-out must be after check-in.' : '');
      if (first) first.focus();
      return !first;
    };
    $$('input', form).forEach(i => i.addEventListener('input', () => setErr(i, '')));

    const summary = () => {
      const t = typeOf(), el = form.elements, L = [];
      L.push(['Request', LABELS[t]]);
      if (t === 'room') { L.push(['Check in', fmt(fIn.value)], ['Check out', fmt(fOut.value)], ['Nights', nightsTxt()], ['Room', el.room.value]); }
      if (t === 'event') L.push(['Event date', fmt(fIn.value)], ['Event type', el.event_type.value]);
      if (t === 'table') L.push(['Date', fmt(fIn.value)], ['Time', el.time.value]);
      if (t !== 'other') L.push(['Guests', el.guests.value]);
      L.push(['Name', el.name.value.trim()], ['Phone', el.phone.value.trim()]);
      if (el.email.value.trim()) L.push(['Email', el.email.value.trim()]);
      if (el.message.value.trim()) L.push(['Message', el.message.value.trim()]);
      return L;
    };
    const waUrl = () => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello Rugumayo Hotel,\n' + summary().map(([k, v]) => `${k}: ${v}`).join('\n'))}`;

    const sendBtn = $('#f-send');
    form.addEventListener('submit', async e => {
      e.preventDefault();
      status.textContent = ''; status.className = 'status';
      if (!validate()) return;
      if (form.elements._honey.value) return; // bot
      const label = $('span', sendBtn).textContent;
      sendBtn.disabled = true; sendBtn.firstElementChild.outerHTML = '<span class="spin" aria-hidden="true"></span>'; $('span:last-child', sendBtn).textContent = 'Sending…';
      const data = Object.fromEntries(summary());
      data._subject = `${LABELS[typeOf()]} from ${form.elements.name.value.trim()} (website)`;
      data._template = 'table'; data._captcha = 'false';
      if (form.elements.email.value.trim()) data._replyto = form.elements.email.value.trim();
      try {
        const ctl = new AbortController(); const to = setTimeout(() => ctl.abort(), 15000);
        const res = await fetch(FORM_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data), signal: ctl.signal });
        clearTimeout(to);
        const out = await res.json().catch(() => ({}));
        if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || 'Send failed');
        $('#success-msg').textContent = `Thank you, ${form.elements.name.value.trim().split(' ')[0]}. Reception has your ${LABELS[typeOf()].toLowerCase()} and will call you on ${form.elements.phone.value.trim()} to confirm.`;
        $('#success-wa').href = waUrl();
        success.classList.add('show'); $('#success-new').focus();
      } catch (err) {
        status.className = 'status bad';
        status.innerHTML = `We couldn't send your request just now. Please use <a href="${esc(waUrl())}" target="_blank" rel="noopener">WhatsApp</a> or call 0750 808535.`;
      } finally {
        sendBtn.disabled = false;
        const sp = $('.spin', sendBtn); if (sp) sp.outerHTML = '<svg class="i" aria-hidden="true"><use href="#i-mail"/></svg>';
        $('span:last-child', sendBtn).textContent = label;
      }
    });
    $('#f-wa').addEventListener('click', () => {
      if (!validate()) return;
      let w = null; try { w = window.open(waUrl(), '_blank', 'noopener'); } catch (_) {}
      status.className = 'status';
      status.innerHTML = w ? 'WhatsApp opened with your request. Just press send.' : `<a href="${esc(waUrl())}" target="_blank" rel="noopener">Tap here to open WhatsApp</a> with your request ready.`;
    });
    $('#success-new').addEventListener('click', () => { success.classList.remove('show'); form.reset(); pairDates(fIn, fOut, refresh); refresh(); $('#f-name').focus(); });
  }

  /* ================= Menu (edit items and prices here) =================
     Each item: [name, description, tags, price]. Tags: 'veg', 'local'.
     Price is optional, e.g. 'UGX 15,000'. Leave it '' to hide it. */
  const MENU = {
    meals: [
      { cat: 'Breakfast', icon: 'sun', note: 'Served every morning', items: [
        ['Full breakfast', 'Eggs your way, sausages, toast, baked beans, fruit and tea or coffee', [], ''],
        ['Spanish omelette', 'Fluffy eggs with onions, tomatoes and green pepper, served with toast', ['veg'], ''],
        ['Rolex', 'Fresh chapati rolled with a vegetable omelette', ['local', 'veg'], ''],
        ['Katogo', 'Matooke cooked with beans or offals, a hearty Ugandan breakfast', ['local'], ''],
        ['Pancakes', 'Golden pancakes with honey and fresh fruit', ['veg'], ''],
        ['Fruit platter', 'Seasonal fruit: pineapple, watermelon, pawpaw and banana', ['veg'], '']
      ] },
      { cat: 'Local favourites', icon: 'pot', note: 'Home-style Ugandan cooking', items: [
        ['Luwombo', 'Chicken or beef slow-steamed in banana leaves with groundnut sauce', ['local'], ''],
        ['Matooke & groundnut sauce', 'Steamed, mashed matooke with rich peanut sauce', ['local', 'veg'], ''],
        ['Chicken stew', 'Tender chicken in tomato and onion stew with rice, posho or matooke', ['local'], ''],
        ['Beef stew', 'Slow-cooked beef with your choice of rice, posho, matooke or chapati', ['local'], ''],
        ['Whole tilapia', 'Fried or stewed tilapia served with chips, rice or matooke', ['local'], ''],
        ['Goat stew', 'Goat meat stewed with spices, served with your choice of starch', ['local'], ''],
        ['Pilau', 'Spiced rice cooked with beef and a side of kachumbari salad', ['local'], ''],
        ['Beans & rice', 'Stewed beans with steamed rice and greens', ['local', 'veg'], '']
      ] },
      { cat: 'Continental', icon: 'plate', note: 'Classics from the grill and kitchen', items: [
        ['Grilled chicken & chips', 'Quarter chicken, grilled and served with chips and salad', [], ''],
        ['Pepper steak', 'Beef steak with pepper sauce, vegetables and chips or rice', [], ''],
        ['Fish fillet & chips', 'Crispy fish fillet with chips, salad and lemon', [], ''],
        ['Spaghetti bolognese', 'Spaghetti in a rich beef and tomato sauce', [], ''],
        ['Vegetable curry', 'Mixed vegetables in a mild curry sauce with rice or chapati', ['veg'], ''],
        ['Club sandwich', 'Chicken, egg, tomato and lettuce, served with chips', [], '']
      ] },
      { cat: 'Grills & snacks', icon: 'fire', note: 'Great with a cold drink', items: [
        ['Muchomo', 'Goat or beef skewers, grilled over charcoal', ['local'], ''],
        ['Chicken wings', 'Spicy or plain, with a dipping sauce', [], ''],
        ['Samosas', 'Crispy pastries with beef or vegetable filling', [], ''],
        ['Chips', 'Golden fries, plain or masala', ['veg'], ''],
        ['Chapati', 'Soft, layered flatbread', ['local', 'veg'], ''],
        ['Fresh salad', 'Garden vegetables with a light dressing', ['veg'], '']
      ] },
      { cat: 'Desserts', icon: 'cake', note: 'Something sweet to finish', items: [
        ['Fruit salad', 'Freshly cut seasonal fruit', ['veg'], ''],
        ['Ice cream', 'Vanilla, chocolate or strawberry', ['veg'], ''],
        ['Banana fritters', 'Warm fried banana with honey', ['veg'], '']
      ] }
    ],
    drinks: [
      { cat: 'Hot drinks', icon: 'cup', note: 'Freshly made', items: [
        ['African tea', 'Tea brewed with milk and spices', ['local'], ''],
        ['Black tea', 'With lemon, ginger or honey on request', [], ''],
        ['Coffee', 'Black or white', [], ''],
        ['Hot chocolate', 'Rich and creamy', [], ''],
        ['Lemon & ginger tea', 'Soothing and fresh', [], '']
      ] },
      { cat: 'Juices & soft drinks', icon: 'glass', note: 'Ice cold', items: [
        ['Fresh passion juice', 'Freshly blended', [], ''],
        ['Fresh mango juice', 'Freshly blended', [], ''],
        ['Pineapple juice', 'Freshly blended', [], ''],
        ['Cocktail juice', 'A fresh mix of seasonal fruit', [], ''],
        ['Sodas', 'Coca-Cola, Fanta, Sprite, Mirinda and more', [], ''],
        ['Mineral water', 'Small or large bottle', [], ''],
        ['Energy drinks', 'Ask for what is in the fridge', [], '']
      ] },
      { cat: 'Beers', icon: 'beer', note: 'Local and imported', items: [
        ['Nile Special', 'Ugandan lager', ['local'], ''],
        ['Club Pilsener', 'Ugandan pilsner', ['local'], ''],
        ['Bell Lager', 'Ugandan lager', ['local'], ''],
        ['Tusker Lite', 'Light lager', [], ''],
        ['Guinness', 'Stout', [], ''],
        ['Castle Lite', 'Light lager', [], '']
      ] },
      { cat: 'Wines & spirits', icon: 'wine', note: 'By the glass or bottle', items: [
        ['Red wine', 'Glass or bottle', [], ''],
        ['White wine', 'Glass or bottle', [], ''],
        ['Uganda Waragi', 'The famous local gin, neat or with a mixer', ['local'], ''],
        ['Whisky', 'Ask for our selection', [], ''],
        ['Vodka', 'With your choice of mixer', [], ''],
        ['Gin & tonic', 'Classic and refreshing', [], '']
      ] }
    ]
  };
  const MICONS = {
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    pot: '<path d="M4 10h16v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-5Zm-2 0h20M9 6c0-1 1-1 1-2m4 2c0-1 1-1 1-2"/>',
    plate: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M2 4v5a2 2 0 0 0 2 2m0-7v16M22 4c-2 0-3 2-3 5h3v11"/>',
    fire: '<path d="M12 22a7 7 0 0 0 7-7c0-4-3-6-4-10-2 2-2 4-2 5-1-1-2-2-2-4-3 3-6 6-6 9a7 7 0 0 0 7 7Z"/>',
    cake: '<path d="M4 21V12h16v9M2 21h20M4 16c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1M12 12V8m0-4v1"/>',
    cup: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Zm13 1h2a2 2 0 0 1 0 4h-2M8 3v3m4-3v3"/>',
    glass: '<path d="M6 3h12l-1.5 17a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1L6 3Zm.6 6h10.8"/><path d="M14 3l2-2"/>',
    beer: '<path d="M5 7h11v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7Zm11 3h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2M5 7a3 3 0 0 1 3-4 3 3 0 0 1 5 0 3 3 0 0 1 3 4M9 11v6m3-6v6"/>',
    wine: '<path d="M8 2h8l-.5 6a3.5 3.5 0 0 1-7 0L8 2Zm4 9.5V21m-4 0h8"/>'
  };
  const menuList = $('#menu-list');
  if (menuList) {
    const toggle = $('.toggle'), cats = $('#mcats'), search = $('#msearch');
    const slug = s => s.toLowerCase().replace(/[^a-z]+/g, '-');
    let kind = location.hash === '#drinks' ? 'drinks' : 'meals';
    const order = new Map();
    try { JSON.parse(sessionStorage.getItem('rh-order') || '[]').forEach(([k, v]) => order.set(k, v)); } catch (_) {}
    const saveOrder = () => { try { sessionStorage.setItem('rh-order', JSON.stringify([...order])); } catch (_) {} };

    const draw = () => {
      const q = search.value.trim().toLowerCase();
      toggle.dataset.kind = kind;
      $$('[data-kind]', toggle).forEach(b => b.setAttribute('aria-selected', b.dataset.kind === kind));
      const groups = MENU[kind].map(g => ({ ...g, items: g.items.filter(it => !q || (it[0] + ' ' + it[1] + ' ' + g.cat).toLowerCase().includes(q)) })).filter(g => g.items.length);
      cats.innerHTML = groups.map((g, i) => `<a href="#${slug(g.cat)}" class="${i ? '' : 'on'}">${esc(g.cat)}</a>`).join('');
      let n = 0;
      menuList.innerHTML = groups.length ? groups.map(g => `
        <section class="mgroup" id="${slug(g.cat)}">
          <div class="mgroup-h"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${MICONS[g.icon]}</svg></span><div><h2>${esc(g.cat)}</h2><p>${esc(g.note)}</p></div></div>
          <ul class="mitems">${g.items.map(([name, desc, tags, price]) => {
            const qn = order.get(name) || 0;
            return `<li class="mitem" style="--i:${n++}">
              <div class="mitem-txt"><h3>${esc(name)}${price ? `<span class="dots"></span><span class="price">${esc(price)}</span>` : ''}</h3><p>${esc(desc)}</p>
              ${tags.length ? `<div class="mtags">${tags.map(t => `<span class="${t}">${t === 'veg' ? 'Vegetarian' : 'Ugandan'}</span>`).join('')}</div>` : ''}</div>
              <button type="button" class="add${qn ? ' added' : ''}" data-add="${esc(name)}" aria-label="Add ${esc(name)} to my order">${qn ? '×' + qn : '+'}</button>
            </li>`; }).join('')}</ul>
        </section>`).join('') : `<p class="mempty">Nothing matches "${esc(search.value)}". Try another word, or ask our staff.</p>`;
      spyCats();
    };
    let catSpy = null;
    const spyCats = () => {
      if (catSpy) catSpy.disconnect();
      catSpy = new IntersectionObserver(es => es.forEach(x => {
        if (x.isIntersecting) $$('a', cats).forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id));
      }), { rootMargin: '-30% 0px -60% 0px' });
      $$('.mgroup', menuList).forEach(s => catSpy.observe(s));
    };
    toggle.addEventListener('click', e => {
      const b = e.target.closest('[data-kind]'); if (!b || b.dataset.kind === kind) return;
      kind = b.dataset.kind; draw();
      try { history.replaceState(null, '', kind === 'drinks' ? '#drinks' : '#menu'); } catch (_) {}
    });
    search.addEventListener('input', draw);
    cats.addEventListener('click', e => {
      const a = e.target.closest('a'); if (!a) return; e.preventDefault();
      const t = document.getElementById(a.getAttribute('href').slice(1));
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 150, behavior: reduced ? 'auto' : 'smooth' });
    });

    /* Order tray */
    const tray = $('#tray'), dlg = $('#order-dlg'), olist = $('#olist');
    document.body.append(tray); // keep it fixed to the screen, outside the animated <main>
    const count = () => [...order.values()].reduce((a, b) => a + b, 0);
    const syncTray = bump => {
      const c = count();
      tray.hidden = c === 0;
      $('#tray-count').textContent = c;
      $('#tray-label').textContent = c === 1 ? 'View my order (1 item)' : `View my order (${c} items)`;
      if (bump) { tray.classList.remove('bump'); void tray.offsetWidth; tray.classList.add('bump'); }
      olist.innerHTML = [...order].map(([k, v]) => `<li><span>${esc(k)}</span><div class="qty"><button type="button" data-dec="${esc(k)}" aria-label="One less ${esc(k)}">−</button><b>${v}</b><button type="button" data-inc="${esc(k)}" aria-label="One more ${esc(k)}">+</button></div></li>`).join('');
      saveOrder();
    };
    const change = (name, d) => {
      const v = (order.get(name) || 0) + d;
      if (v > 0) order.set(name, v); else order.delete(name);
      $$('[data-add]', menuList).forEach(b => { if (b.dataset.add === name) { b.classList.toggle('added', v > 0); b.textContent = v > 0 ? '×' + v : '+'; } });
      syncTray(true);
      if (!order.size) closeDlg(dlg);
    };
    menuList.addEventListener('click', e => {
      const b = e.target.closest('[data-add]'); if (!b) return;
      change(b.dataset.add, 1); b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump');
    });
    olist.addEventListener('click', e => {
      const i = e.target.closest('[data-inc]'), d = e.target.closest('[data-dec]');
      if (i) change(i.dataset.inc, 1); if (d) change(d.dataset.dec, -1);
    });
    $('#tray-open').addEventListener('click', () => { $('#o-status').textContent = ''; openDlg(dlg); });
    $('#order-x').addEventListener('click', () => closeDlg(dlg));
    $('#o-where').addEventListener('change', () => { $('#o-room-wrap').hidden = $('#o-where').value !== 'My room'; });
    $('#o-clear').addEventListener('click', () => { [...order.keys()].forEach(k => change(k, -order.get(k))); });
    $('#order-form').addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#o-name').value.trim(), phone = $('#o-phone').value.trim(), st = $('#o-status');
      if (name.length < 2 || phone.replace(/\D/g, '').length < 9) { st.className = 'status bad'; st.textContent = 'Please add your name and a phone number.'; return; }
      const where = $('#o-where').value + ($('#o-where').value === 'My room' && $('#o-room').value.trim() ? ' ' + $('#o-room').value.trim() : '');
      const lines = ['Hello Rugumayo Hotel, I would like to order:', ...[...order].map(([k, v]) => `• ${v} × ${k}`), `Serve at: ${where}`, `Name: ${name}`, `Phone: ${phone}`];
      if ($('#o-notes').value.trim()) lines.push(`Notes: ${$('#o-notes').value.trim()}`);
      const url = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
      let w = null; try { w = window.open(url, '_blank', 'noopener'); } catch (_) {}
      st.className = 'status';
      st.innerHTML = w ? 'WhatsApp opened with your order. Just press send.' : `<a href="${esc(url)}" target="_blank" rel="noopener">Tap here to send your order on WhatsApp</a>, or call 0750 808535.`;
    });
    draw(); syncTray(false);
    if (location.hash === '#drinks') setTimeout(() => menuList.scrollIntoView({ behavior: 'auto' }), 50);
  }

  /* ================= Scroll reveal ================= */
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' });
  $$('.rv, .rv-img, .rv-left').forEach(el => io.observe(el));

  $$('.yr').forEach(y => { y.textContent = new Date().getFullYear(); });
}
