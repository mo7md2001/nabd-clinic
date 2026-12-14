/* Nabeeq — نَبيق · clinic booking app
   Pages: home (index), doctor, booking, bookings. Data in data.js, photos in imgs.js. */

(function () {
  'use strict';

  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const KEY = 'nabd_bookings_v1';

  /* ---------- small utils ---------- */
  function toast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(t._h);
    t._h = setTimeout(() => t.classList.remove('show'), 2600);
  }

  const DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const DAYS_SHORT = ['حد', 'اتنين', 'تلات', 'أربع', 'خميس', 'جمعة', 'سبت'];
  const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  function addDays(d, n) { const x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function iso(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function parseISO(s) { const p = (s || '').split('-').map(Number); return new Date(p[0], p[1] - 1, p[2]); }
  function dayLabel(d) { return DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + MONTHS[d.getMonth()]; }
  function dayShort(d) { return DAYS[d.getDay()] + ' ' + d.getDate() + '/' + (d.getMonth() + 1); }

  function initials(name) {
    const parts = name.replace(/^د\.?\s*/, '').trim().split(/\s+/);
    return (parts[0] || '').charAt(0) + (parts[1] ? parts[1].charAt(0) : '');
  }

  const ICONS = {
    stethoscope: '<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 15v2a4 4 0 0 0 8 0v-2"/><circle cx="19" cy="11" r="2.2"/>',
    child: '<circle cx="12" cy="7" r="3.2"/><path d="M6 21v-3a6 6 0 0 1 12 0v3"/><path d="M9.5 7h.01M14.5 7h.01"/>',
    tooth: '<path d="M12 3c3.5 0 5 2 5 5 0 2.5-1 4-1.5 7-.3 2-.6 4-1.7 4-1.2 0-1-3-1.8-3s-.6 3-1.8 3c-1.1 0-1.4-2-1.7-4C8 12 7 10.5 7 8c0-3 1.5-5 5-5Z"/>',
    skin: '<path d="M4 8c3-3 6 1 9-1s5 1 7-1"/><path d="M4 13c3-3 6 1 9-1s5 1 7-1"/><path d="M4 18c3-3 6 1 9-1s5 1 7-1"/>',
    eye: '<path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/>',
    bone: '<path d="M7 5a2.2 2.2 0 1 0-2 3.4L15.6 19a2.2 2.2 0 1 0 3.4-2L7 5Z"/><path d="M5 8a2.2 2.2 0 1 0 2 3.4"/><path d="M17.6 16a2.2 2.2 0 1 1 1.4 1"/>',
    heart: '<path d="M12 20s-7-4.4-7-9a4 4 0 0 1 7-2.6A4 4 0 0 1 19 11c0 4.6-7 9-7 9Z"/>',
    ear: '<path d="M8 8a4 4 0 1 1 8 0c0 3-3 3.5-3 6a3 3 0 0 1-6 0"/><path d="M11 8a1.5 1.5 0 1 1 3 0c0 1.5-1.5 1.5-1.5 3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24">' + (ICONS[name] || ICONS.heart) + '</svg>';
  }
  const STAR = '<svg viewBox="0 0 24 24"><path d="m12 2.6 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.5 6.1 20.6l1.2-6.5-4.8-4.6 6.6-.9L12 2.6Z"/></svg>';

  /* ---------- storage ---------- */
  function loadBookings() {
    try { return JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { return []; }
  }
  function saveBookings(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* private mode */ }
  }
  function makeRef() {
    const used = loadBookings().map(b => b.ref);
    let ref;
    do { ref = 'NBD-' + String(Math.floor(1000 + Math.random() * 9000)); } while (used.indexOf(ref) > -1);
    return ref;
  }

  /* ---------- free slots ---------- */
  function freeSlots(doc, offset) {
    const now = new Date();
    return slotsFor(doc.id, offset).filter(s => {
      if (s.taken) return false;
      if (offset === 0 && s.min <= now.getHours() * 60 + now.getMinutes() + 45) return false;
      return true;
    });
  }
  function hasFree(doc, offset) { return freeSlots(doc, offset).length > 0; }
  function freeThisWeek(doc) {
    for (let i = 0; i < 7; i++) if (hasFree(doc, i)) return true;
    return false;
  }

  /* ---------- HOME ---------- */
  function filterState() {
    const params = new URLSearchParams(location.search);
    return { spec: params.get('spec') || '', area: params.get('area') || '', day: params.get('day') || 'any' };
  }

  /* ---------- HOME ---------- */
  function initHome() {
    const img = $('#heroImg');
    if (img && window.IMGS) img.src = IMGS.hero;

    const specSel = $('#specSel'), areaSel = $('#areaSel'), daySel = $('#daySel');
    if (!specSel || !areaSel || !daySel) return;
    SPECIALTIES.forEach(s => specSel.insertAdjacentHTML('beforeend', '<option value="' + s.id + '">' + s.name + ' — ' + s.desc + '</option>'));
    AREAS.slice(1).forEach(a => areaSel.insertAdjacentHTML('beforeend', '<option value="' + a + '">' + a + '</option>'));

    const form = $('#searchForm');
    if (form) form.addEventListener('submit', e => {
      e.preventDefault();
      const q = [];
      if (specSel.value) q.push('spec=' + encodeURIComponent(specSel.value));
      if (areaSel.value) q.push('area=' + encodeURIComponent(areaSel.value));
      if (daySel.value && daySel.value !== 'any') q.push('day=' + encodeURIComponent(daySel.value));
      location.href = 'doctors.html' + (q.length ? '?' + q.join('&') : '');
    });
  }

  /* ---------- SPECIALTIES ---------- */
  function initSpecialties() {
    const box = $('#specs');
    if (!box) return;
    const count = $('#specCount');
    if (count) count.textContent = SPECIALTIES.length + ' تخصص';
    box.innerHTML = SPECIALTIES.map(s =>
      '<button class="spec" type="button" data-href="doctors.html?spec=' + encodeURIComponent(s.id) + '">' +
        '<span class="ic">' + icon(s.icon) + '</span>' +
        '<b>' + s.name + '</b><span>' + s.desc + '</span>' +
      '</button>').join('');
    box.addEventListener('click', e => {
      const b = e.target.closest('.spec');
      if (b && b.dataset.href) location.href = b.dataset.href;
    });
  }

  /* ---------- DOCTORS ---------- */
  function initDoctors() {
    const areaPills = $('#areaPills'), docs = $('#docs');
    if (!areaPills || !docs) return;
    const state = filterState();
    const sub = $('#docsSub'), countEl = $('#docCount'), empty = $('#empty');

    areaPills.innerHTML = AREAS.map(a =>
      '<button class="pill' + (a === 'الكل' && !state.area ? ' on' : '') + '" type="button" data-area="' + (a === 'الكل' ? '' : a) + '">' + a + '</button>').join('');

    function sync() {
      $$('#areaPills .pill').forEach(b => b.classList.toggle('on', (b.dataset.area || '') === state.area));
    }

    function render() {
      const list = DOCTORS.filter(d => {
        if (state.spec && d.spec !== state.spec) return false;
        if (state.area && d.area !== state.area) return false;
        if (state.day === 'today' && !hasFree(d, 0)) return false;
        if (state.day === 'tomorrow' && !hasFree(d, 1)) return false;
        if (state.day === 'week' && !freeThisWeek(d)) return false;
        return true;
      });

      const specName = (SPECIALTIES.find(s => s.id === state.spec) || {}).name;
      const bits = [];
      if (specName) bits.push(specName);
      if (state.area) bits.push(state.area);
      if (sub) sub.textContent = bits.length
        ? 'دكاترة ' + bits.join(' في ') + (list.length ? '.' : ' — مفيش نتايج.')
        : 'كل الدكاترة في القاهرة والجيزة.';
      if (countEl) countEl.textContent = list.length + ' دكتور';
      if (empty) empty.style.display = list.length ? 'none' : 'block';

      docs.innerHTML = list.map(d => {
        const nxt = nextSlot(d);
        return '<article class="doc" data-id="' + d.id + '">' +
          '<div class="mono">' + initials(d.name) + '</div>' +
          '<div class="info">' +
            '<h3>' + d.name + '</h3>' +
            '<div class="spec-line">' + d.title + '</div>' +
            '<div class="meta"><span>' + d.area + '</span><i class="dot"></i><span>' + d.clinic + '</span><i class="dot"></i><span>' + d.wait + '</span></div>' +
            '<div class="foot">' +
              '<span class="stars">' + STAR + d.rating.toFixed(1) + ' <span style="color:var(--muted);font-weight:600">(' + d.reviewsCount + ')</span></span>' +
              '<span class="fee">الكشف <b>' + d.fee + '</b> ج.م</span>' +
              (nxt ? '<span class="next">أقرب ميعاد ' + nxt + '</span>' : '<span class="next off">' + (d.open ? 'احجز في أقرب يوم' : 'مغلق مؤقتاً') + '</span>') +
              '<button class="book" type="button">احجز ميعاد</button>' +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');
    }

    areaPills.addEventListener('click', e => {
      const b = e.target.closest('.pill');
      if (!b) return;
      state.area = b.dataset.area || '';
      sync(); render();
    });
    docs.addEventListener('click', e => {
      const card = e.target.closest('.doc');
      if (!card) return;
      location.href = 'doctor.html?id=' + card.dataset.id;
    });

    sync(); render();
  }

  /* ---------- DOCTOR ---------- */
  function initDoctor() {
    const id = Number(new URLSearchParams(location.search).get('id'));
    const doc = DOCTORS.find(d => d.id === id);
    if (!doc) { location.replace('index.html'); return; }

    document.title = doc.name + ' — ' + doc.specName + ' | نَبيق';

    $('#pcard').innerHTML =
      '<div class="phead">' +
        '<div class="mono">' + initials(doc.name) + '</div>' +
        '<div>' +
          '<h1>' + doc.name + '</h1>' +
          '<div class="spec-line">' + doc.title + '</div>' +
          '<div class="meta">' + doc.area + ' · ' + doc.clinic + ' · خبرة ' + doc.years + ' سنة · ' +
            '<span class="stars" style="font-size:13.5px">' + STAR + doc.rating.toFixed(1) + ' (' + doc.reviewsCount + ' تقييم)</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<p class="bio">' + doc.bio + '</p>' +
      '<div class="facts">' +
        '<div class="fact"><span>سعر الكشف</span><b>' + money(doc.fee) + '</b></div>' +
        '<div class="fact"><span>مواعيد العيادة</span><b>' + doc.hours + '</b></div>' +
        '<div class="fact"><span>وقت الانتظار</span><b>' + doc.wait + '</b></div>' +
        '<div class="fact"><span>التأمين</span><b>' + (doc.insurance.length ? doc.insurance.join(' · ') : 'كاش فقط') + '</b></div>' +
      '</div>';

    $('#tDoc').textContent = doc.name;
    $('#tSpec').textContent = doc.specName;
    $('#tFee').textContent = money(doc.fee);

    /* tabs */
    const tabs = $$('#tabs button');
    tabs.forEach(b => b.addEventListener('click', () => {
      tabs.forEach(x => x.classList.toggle('on', x === b));
      ['slots', 'reviews', 'clinic'].forEach(k => {
        $('#tab-' + k).style.display = (k === b.dataset.tab) ? 'block' : 'none';
      });
    }));

    /* days */
    const today = new Date();
    let dayOffset = 0, picked = null;
    const daysEl = $('#days');
    for (let i = 0; i < 7; i++) {
      const d = addDays(today, i);
      const free = freeSlots(doc, i).length;
      daysEl.insertAdjacentHTML('beforeend',
        '<button class="day' + (i === 0 ? ' on' : '') + '" data-off="' + i + '"' + (free ? '' : ' disabled style="opacity:.45"') + '>' +
          '<b>' + d.getDate() + '</b><span>' + DAYS_SHORT[d.getDay()] + '</span>' +
        '</button>');
    }

    function renderSlots() {
      const list = slotsFor(doc.id, dayOffset);
      const now = new Date();
      const nowMin = now.getHours() * 60 + now.getMinutes();
      $('#slotsHint').textContent = dayOffset === 0
        ? 'مواعيد النهاردة الفاضية بس — اللي فات معاده بيتشطب.'
        : 'مواعيد ' + dayLabel(addDays(today, dayOffset)) + ' — الفاضي بس اللي بيتفعّل.';
      $('#slots').innerHTML = list.map(s => {
        const past = dayOffset === 0 && s.min <= nowMin + 45;
        const off = s.taken || past;
        const on = picked && picked.off === dayOffset && picked.min === s.min;
        return '<button class="slot' + (on ? ' on' : '') + '" data-min="' + s.min + '"' + (off ? ' disabled' : '') + '>' + s.label + '</button>';
      }).join('');
    }

    daysEl.addEventListener('click', e => {
      const b = e.target.closest('.day');
      if (!b || b.disabled) return;
      dayOffset = Number(b.dataset.off);
      picked = null;
      $$('#days .day').forEach(x => x.classList.toggle('on', x === b));
      renderSlots(); updateTicket();
    });

    $('#slots').addEventListener('click', e => {
      const b = e.target.closest('.slot');
      if (!b || b.disabled) return;
      picked = { off: dayOffset, min: Number(b.dataset.min) };
      $$('#slots .slot').forEach(x => x.classList.toggle('on', x === b));
      updateTicket();
    });

    function updateTicket() {
      const d = addDays(today, dayOffset);
      $('#tDay').textContent = dayLabel(d);
      if (picked) {
        $('#tTime').textContent = fmtTime(picked.min);
        $('#tGo').disabled = false;
      } else {
        $('#tTime').textContent = 'اختار ميعاد';
        $('#tGo').disabled = true;
      }
    }

    $('#tGo').addEventListener('click', () => {
      if (!picked) return;
      location.href = 'booking.html?id=' + doc.id + '&d=' + picked.off + '&t=' + picked.min;
    });

    /* reviews */
    $('#revHint').textContent = doc.rating.toFixed(1) + ' من 5 من ' + doc.reviewsCount + ' تقييم — دي آخر التقييمات.';
    $('#reviews').innerHTML = doc.reviews.map(r =>
      '<div class="review">' +
        '<div class="top">' +
          '<div class="who"><b>' + r.who + '</b><span>' + r.when + '</span></div>' +
          '<span class="st stars">' + STAR + r.stars.toFixed(1) + '</span>' +
        '</div>' +
        '<p>' + r.text + '</p>' +
      '</div>').join('');

    /* clinic */
    $('#clinicAddr').textContent = doc.clinic + ' — ' + doc.address;
    $('#clinicFacts').innerHTML =
      '<div class="fact"><span>المواعيد</span><b>' + doc.hours + '</b></div>' +
      '<div class="fact"><span>الانتظار المتوقع</span><b>' + doc.wait + '</b></div>' +
      '<div class="fact"><span>التأمين المقبول</span><b>' + (doc.insurance.length ? doc.insurance.join(' · ') : 'كاش فقط') + '</b></div>' +
      '<div class="fact"><span>الاستفسار</span><b><a href="https://wa.me/201000000000" target="_blank" rel="noopener" style="color:var(--teal-3)">واتساب نَبيق</a></b></div>';

    renderSlots(); updateTicket();
  }

  /* ---------- BOOKING ---------- */
  function initBooking() {
    const q = new URLSearchParams(location.search);
    const doc = DOCTORS.find(d => d.id === Number(q.get('id')));

    /* returning to a confirmed booking (refresh / shared link) */
    const refParam = q.get('ref');
    if (refParam) {
      const b = loadBookings().find(x => x.ref === refParam);
      if (b) { showSuccess(b); return; }
    }
    if (!doc) { location.replace('index.html'); return; }

    const off = Math.max(0, Math.min(6, Number(q.get('d') || 0)));
    const min = Number(q.get('t'));
    if (!min) { location.replace('doctor.html?id=' + doc.id); return; }

    const when = addDays(new Date(), off);
    $('#tDoc').textContent = doc.name;
    $('#tSpec').textContent = doc.specName;
    $('#tClinic').textContent = doc.clinic;
    $('#tDay').textContent = dayLabel(when);
    $('#tTime').textContent = fmtTime(min);
    $('#tFee').textContent = money(doc.fee);
    $('#backLink').href = 'doctor.html?id=' + doc.id;

    const nameEl = $('#pName'), phoneEl = $('#pPhone'), noteEl = $('#pNote');

    function validName(v) { return v.trim().length >= 3; }
    function validPhone(v) { return /^01[0125][0-9]{8}$/.test(v.replace(/[\s-]/g, '')); }

    nameEl.addEventListener('input', () => { nameEl.classList.remove('err'); $('#errName').classList.remove('show'); });
    phoneEl.addEventListener('input', () => { phoneEl.classList.remove('err'); $('#errPhone').classList.remove('show'); });

    $('#confirmBtn').addEventListener('click', () => {
      const name = nameEl.value.trim();
      const phone = phoneEl.value.trim();
      let ok = true;
      if (!validName(name)) { nameEl.classList.add('err'); $('#errName').classList.add('show'); ok = false; }
      if (!validPhone(phone)) { phoneEl.classList.add('err'); $('#errPhone').classList.add('show'); ok = false; }
      if (!ok) {
        (nameEl.classList.contains('err') ? nameEl : phoneEl).focus();
        toast('راجع البيانات المعلّمة بالأحمر');
        return;
      }

      const booking = {
        ref: makeRef(),
        docId: doc.id,
        date: iso(when),
        min: min,
        name: name,
        phone: phone.replace(/[\s-]/g, ''),
        note: noteEl.value.trim(),
        createdAt: new Date().toISOString()
      };
      const list = loadBookings();
      list.push(booking);
      saveBookings(list);

      try { history.replaceState(null, '', 'booking.html?ref=' + booking.ref); } catch (e) { /* ignore */ }
      showSuccess(booking);
    });

    function showSuccess(b) {
      const d = DOCTORS.find(x => x.id === b.docId) || doc;
      $('#bookingView').style.display = 'none';
      $('#successView').style.display = 'block';
      $('#refCode').textContent = b.ref;
      $('#sDoc').textContent = d.name + ' — ' + d.specName;
      $('#sClinic').textContent = d.clinic + ' · ' + d.address;
      $('#sWhen').textContent = dayLabel(parseISO(b.date)) + ' — ' + fmtTime(b.min);
      $('#sFee').textContent = money(d.fee);
      document.title = 'تم تأكيد الحجز ' + b.ref + ' — نَبيق';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  /* ---------- BOOKINGS ---------- */
  function initBookings() {
    function render() {
      const list = loadBookings().slice().sort((a, b) =>
        (a.date + String(a.min).padStart(4, '0')).localeCompare(b.date + String(b.min).padStart(4, '0')));
      const now = new Date();
      $('#bkCount').textContent = list.length ? list.length + ' حجز' : 'فاضي';
      $('#bkEmpty').style.display = list.length ? 'none' : 'block';

      $('#bkList').innerHTML = list.map(b => {
        const d = DOCTORS.find(x => x.id === b.docId) || { name: 'دكتور', specName: '', clinic: '', fee: 0 };
        const when = parseISO(b.date);
        const past = new Date(when.getFullYear(), when.getMonth(), when.getDate(), 0, b.min) < now;
        return '<div class="bk" data-ref="' + b.ref + '">' +
          '<div class="when"><b>' + when.getDate() + '</b><span>' + DAYS_SHORT[when.getDay()] + ' · ' + MONTHS[when.getMonth()] + '</span></div>' +
          '<div class="info">' +
            '<b>' + d.name + (d.specName ? ' — ' + d.specName : '') + '</b>' +
            '<div>' + fmtTime(b.min) + (d.clinic ? ' · ' + d.clinic : '') + '</div>' +
            '<div>' + b.name + ' · ' + b.phone + '</div>' +
          '</div>' +
          '<span class="code">' + b.ref + '</span>' +
          (past
            ? '<span class="code" style="background:rgba(22,33,31,.06);color:var(--muted)">انتهى</span>'
            : '<button class="x" data-cancel="' + b.ref + '">إلغاء الحجز</button>') +
        '</div>';
      }).join('');
    }

    $('#bkList').addEventListener('click', e => {
      const b = e.target.closest('[data-cancel]');
      if (!b) return;
      const ref = b.dataset.cancel;
      const list = loadBookings().filter(x => x.ref !== ref);
      saveBookings(list);
      render();
      toast('تم إلغاء الحجز ' + ref);
    });

    render();
  }

  /* ---------- reveal ---------- */
  function initReveal() {
    const els = $$('.rv');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: .15 });
    els.forEach(e => io.observe(e));
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (page === 'home') initHome();
    else if (page === 'specialties') initSpecialties();
    else if (page === 'doctors') initDoctors();
    else if (page === 'doctor') initDoctor();
    else if (page === 'booking') initBooking();
    else if (page === 'bookings') initBookings();
    initReveal();
  });
})();
