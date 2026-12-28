/* Plyavi Residency */
(function () {
  'use strict';

  /*
   * Site settings. Fill these in before launch.
   * formEndpoint: any service that accepts a JSON POST (Formspree, Getform, a serverless function).
   * contactEmail: used for the email fallback when no endpoint is set.
   * nextCity: switches the hero chip to a live countdown, e.g.
   *   { name: 'Mumbai', event: 'Devcon', dayZero: '2027-11-03T09:00:00+05:30' }
   */
  const CONFIG = {
    formEndpoint: '',
    contactEmail: '',
    nextCity: null
  };

  const DAYS = [
    { n: 'Phase 1', label: 'Arrive early', img: 'listen', title: 'Arrive early and scope the city.', summary: 'Local and international builders convene early to inspect a real city or country problem suited for Web3 and Ethereum.', plan: ['Meet local partners and inspect the problem on the street.', 'Pair local context leads with Ethereum engineers.', 'Set one Web3 problem-solving and hackathon target.'] },
    { n: 'Phase 2', label: 'Architect', video: 'workshop', title: 'Design for the Ethereum ecosystem.', summary: 'We do not build normal Web2 apps. Squads design smart contracts, Layer 2 rails, and onchain proofs tailored to the issue.', plan: ['Define smart-contract logic and privacy rules.', 'Choose Ethereum L2s, wallets, and decentralized storage.', 'Review Web3 architecture across squads.'] },
    { n: 'Phase 3', label: 'Workshops', video: 'coding', title: 'ETHGlobal sponsor workshops.', summary: 'During the residency, ETHGlobal hackathon sponsor tracks host workshops so developers learn to integrate sponsor products into the fix.', plan: ['Hands-on workshops from ETHGlobal sponsor teams.', 'Map sponsor SDKs directly onto city problem tracks.', 'Office hours with protocol engineers on-site.'] },
    { n: 'Phase 4', label: 'Build', img: 'test', title: 'Build the Ethereum core.', summary: 'Focused Web3 engineering. Teams deploy contracts, wire sponsor protocols, and build real onchain flows.', plan: ['Deploy smart contracts and test onchain interactions.', 'Integrate sponsor products and Ethereum tooling.', 'Cross-squad sync to unblock integrations.'] },
    { n: 'Phase 5', label: 'Validate', img: 'translate', title: 'Test with local stakeholders.', summary: 'Builders validate the live Web3 solution alongside local partners to ensure it solves the real bottleneck.', plan: ['Walk local partners through live onchain workflows.', 'Refine wallet flows, clarity, and reliability.', 'Adjust scope based on real feedback.'] },
    { n: 'Phase 6', label: 'Harden', img: 'handover', title: 'Security checks & polish.', summary: 'Teams harden smart contracts, verify sponsor track integrations, and publish open-source code.', plan: ['Audit contract permissions and edge cases.', 'Document Ethereum and sponsor integrations.', 'Prepare live demos for Plyavi and partners.'] },
    { n: 'Phase 7', label: 'Represent', img: 'demo', title: 'Represent Plyavi & sponsors.', summary: 'Fellows represent Plyavi alongside our sponsors and partners—demonstrating Web3 solutions built for the host city.', plan: ['Final demo polish with sponsor mentors.', 'Present working Ethereum solutions to local allies.', 'Prepare submissions for hackathon judging.'] },
    { n: 'Phase 8', label: 'Hackathon', img: 'showcase', title: 'Push into the hackathons.', summary: 'Squads carry residency builds and sponsor integrations directly into ETHGlobal and conference hackathons.', plan: ['Enter ETHGlobal & event hackathons with live Web3 builds.', 'Present sponsor-integrated solutions to judges.', 'Coordinate next steps with partners and sponsors.'] }
  ];

  const TRACKS = [
    {
      id: 'flood-relief', photo: 'flood', cat: 'climate', catLabel: 'Climate', title: 'Flood relief',
      problem: 'Flood aid takes weeks to reach families.',
      fix: 'Aid pays out automatically when river sensors pass a danger level.',
      ships: 'An L2 parametric relief vault integrated with sponsor oracle and wallet tooling, pushed into event hackathons.',
      why: 'Smart contracts run transparently on Ethereum so funds unlock automatically when oracle thresholds trigger.',
      roles: ['Smart-contract developer', 'Data developer', 'Mobile designer', 'Local relief group']
    },
    {
      id: 'vendor-pay', photo: 'vendor', cat: 'money', catLabel: 'Money', title: 'Street-vendor payments',
      problem: 'Small shops lose 2.5–5% of every sale to card fees.',
      fix: 'A QR code that takes instant digital payments for almost nothing.',
      ships: 'An L2 stablecoin point-of-sale powered by passkey smart wallets and sponsor paymasters.',
      why: 'Ethereum L2 settlement and sponsored gas eliminate card fees while keeping custody onchain.',
      roles: ['Wallet developer', 'Front-end developer', 'Local cash-out partner', 'Field tester']
    },
    {
      id: 'city-budget', photo: 'voting', cat: 'voting', catLabel: 'Voting', title: 'Neighbourhood budgets',
      problem: 'People do not trust city budget votes, so many do not vote.',
      fix: 'Residents vote privately, and anyone can check the count.',
      ships: 'A zero-knowledge onchain ballot dApp integrated with Ethereum identity and privacy sponsor protocols.',
      why: 'ZK proofs confirm district eligibility on Ethereum without revealing who voted or how.',
      roles: ['Privacy engineer', 'Researcher', 'Back-end developer', 'City partner']
    },
    {
      id: 'repair-tracker', photo: 'repair', cat: 'works', catLabel: 'Public works', title: 'Road and school repairs',
      problem: 'Nobody can easily check if paid-for repairs were done.',
      fix: 'Neighbours post dated photos of each job, on a record nobody can edit.',
      ships: 'An Ethereum attestation explorer linking municipal milestones to signed citizen proofs.',
      why: 'Onchain attestations and decentralized timestamps prevent silent alteration of public work records.',
      roles: ['Developer', 'Mapping developer', 'Local journalist', 'Civic group']
    },
    {
      id: 'savings-circles', photo: 'savings', cat: 'money', catLabel: 'Money', title: 'Savings circles',
      problem: 'Group savings run on paper and chat. Records get lost.',
      fix: 'A shared record with clear turns, and payouts that need group approval.',
      ships: 'A Safe multisig group treasury dApp with onchain contribution proofs and social recovery.',
      why: 'Onchain multisig rules enforce group approvals while creating portable Web3 reputation.',
      roles: ['Wallet developer', 'Mobile developer', 'Community organiser', 'Designer']
    },
    {
      id: 'air-water', photo: 'air', cat: 'climate', catLabel: 'Climate', title: 'Air and water sensors',
      problem: 'Pollution data can be quietly changed or deleted.',
      fix: 'Cheap sensors sign each reading and publish it where it cannot be edited.',
      ships: 'A DePIN sensor pipeline anchoring signed air and water readings on Ethereum L2s.',
      why: 'Cryptographic signatures verified onchain make environmental data tamper-evident for public accountability.',
      roles: ['Firmware engineer', 'Data developer', 'Front-end developer', 'Environmental group']
    }
  ];

  const ROLE_COPY = {
    fellow: { kicker: 'Plyavi · Builder', title: 'Apply as a builder', submit: 'Send application', done: 'Thank you. Your application is in.', doneText: 'We reply when your city opens.' },
    partner: { kicker: 'Plyavi · Local group', title: 'Bring a problem', submit: 'Send to the team', done: 'Thank you. We have your problem.', doneText: 'Someone from the team will reply to talk it through.' },
    sponsor: { kicker: 'Plyavi · Partners', title: 'Request private sponsor deck', submit: 'Request sponsor deck', done: 'Thank you. We will be in touch.', doneText: 'We will review your request and share our private Sponsor Deck directly with you.' }
  };

  const ALT = {
    listen: 'Residents gathered on a neighbourhood street.',
    test: 'A woman trying an app on her phone.',
    translate: 'A hand holding a smartphone.',
    handover: 'A small group around a table, learning together.',
    demo: 'A speaker presenting to a local audience.',
    showcase: 'A speaker on stage in front of a large audience.',
    workshop: 'A team sketching ideas on sticky notes.',
    coding: 'Two developers working together at a screen.'
  };

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;

  /* ---------- Theme ---------- */
  const themeToggle = $('#themeToggle');
  if (themeToggle) {
    const syncTheme = () => {
      const dark = root.getAttribute('data-theme') === 'dark';
      themeToggle.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('plyavi-theme', next); } catch (e) { /* storage blocked */ }
      syncTheme();
    });
    syncTheme();
  }

  /* ---------- Header & active section ---------- */
  const topbar = $('#topbar');
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      topbar.classList.toggle('is-scrolled', window.scrollY > 8);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = $$('.nav a');
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
    });
  }, { rootMargin: '-45% 0px -54% 0px' });
  $$('main section[id]').forEach((s) => sectionObserver.observe(s));

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('#menuBtn');
  const sheet = $('#mobileMenu');
  function setMenu(open) {
    sheet.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuBtn.addEventListener('click', () => setMenu(sheet.hidden));
  sheet.addEventListener('click', (e) => { if (e.target.closest('a, button')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia('(min-width: 961px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

  /* ---------- Live chip ---------- */
  const liveText = $('#liveText');
  if (CONFIG.nextCity && CONFIG.nextCity.dayZero) {
    const dayZero = new Date(CONFIG.nextCity.dayZero).getTime();
    const arrive = dayZero - 7 * 864e5;
    const tick = () => {
      const now = Date.now();
      const label = CONFIG.nextCity.name;
      if (now < arrive) {
        const d = Math.ceil((arrive - now) / 864e5);
        liveText.textContent = label + ' · starts in ' + d + (d === 1 ? ' day' : ' days');
      } else if (now < dayZero) {
        const d = Math.ceil((dayZero - now) / 864e5);
        liveText.textContent = label + ' · live now, Day ' + d;
      } else {
        liveText.textContent = 'Announcing soon';
      }
    };
    tick();
    setInterval(tick, 60000);
  }

  /* ---------- The week ---------- */
  const tabsEl = $('#dayTabs');
  const panel = $('#dayPanel');
  let activeDay = 0;
  tabsEl.innerHTML = DAYS.map((d, i) => (
    '<button class="daytab" type="button" role="tab" id="daytab-' + i + '" aria-controls="dayPanel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' +
      '<span class="daytab__n">0' + (i + 1) + '</span><span class="daytab__l">' + d.label + '</span>' +
    '</button>'
  )).join('');
  const dayTabs = $$('.daytab', tabsEl);

  function renderDay(i, animate) {
    const d = DAYS[i];
    panel.setAttribute('aria-labelledby', 'daytab-' + i);
    const media = d.video
      ? '<video src="assets/video/' + d.video + '.mp4" poster="assets/video/' + d.video + '.jpg" width="1280" height="720" muted loop playsinline preload="metadata" aria-label="' + ALT[d.video] + '"' + (reduceMotion.matches ? '' : ' autoplay') + '></video>'
      : '<picture><source type="image/webp" srcset="assets/photos/' + d.img + '-720.webp 720w, assets/photos/' + d.img + '-1200.webp 1200w" sizes="(max-width: 960px) 100vw, 560px" /><img src="assets/photos/' + d.img + '-1200.jpg" width="1200" height="750" alt="' + ALT[d.img] + '" decoding="async" /></picture>';
    panel.innerHTML =
      '<figure class="dayview__img' + (d.video ? ' is-video' : '') + '">' + media + '</figure>' +
      '<p class="dayview__code mono">' + d.n + ' · ' + d.label + '</p>' +
      '<h3 class="dayview__t">' + d.title + '</h3>' +
      '<p class="dayview__p">' + d.summary + '</p>' +
      '<ul class="dayview__plan">' +
        ['Morning', 'Afternoon', 'Evening'].map((t, k) => '<li><span class="mono">' + t + '</span><span>' + d.plan[k] + '</span></li>').join('') +
      '</ul>';
    if (animate && !reduceMotion.matches) {
      panel.classList.remove('is-swap');
      void panel.offsetWidth;
      panel.classList.add('is-swap');
    }
  }
  function selectDay(i, focus) {
    activeDay = i;
    dayTabs.forEach((t, k) => {
      const on = k === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    renderDay(i, true);
    const tab = dayTabs[i];
    if (focus) tab.focus({ preventScroll: true });
    if (tabsEl.scrollWidth > tabsEl.clientWidth) {
      tabsEl.scrollTo({ left: tab.offsetLeft - 20, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }
  tabsEl.addEventListener('click', (e) => {
    const t = e.target.closest('.daytab');
    if (t) selectDay(Number(t.dataset.i));
  });
  tabsEl.addEventListener('keydown', (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (e.key in keys) next = (activeDay + keys[e.key] + DAYS.length) % DAYS.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = DAYS.length - 1;
    if (next !== null) { e.preventDefault(); selectDay(next, true); }
  });
  renderDay(0, false);

  /* ---------- Filters ---------- */
  function bindFilter(groupSel, itemsSel, onChange) {
    const group = $(groupSel);
    group.addEventListener('click', (e) => {
      const chip = e.target.closest('.chip');
      if (!chip) return;
      const f = chip.dataset.filter;
      $$('.chip', group).forEach((c) => {
        const on = c === chip;
        c.classList.toggle('is-on', on);
        c.setAttribute('aria-pressed', String(on));
      });
      $$(itemsSel).forEach((el) => {
        const cat = el.dataset.cat;
        el.hidden = !(f === 'all' || cat === f || cat === 'all');
      });
      if (onChange) onChange(f);
    });
  }
  bindFilter('#circuitFilter', '.circuit', (f) => {
    $$('#routeSvg .city').forEach((g) => {
      const cats = g.dataset.cats.split(' ');
      g.classList.toggle('is-dim', !(f === 'all' || f === 'devcon' || cats.includes(f)));
    });
  });

  /* ---------- Tracks ---------- */
  const tracksGrid = $('#tracksGrid');
  tracksGrid.innerHTML = TRACKS.map((t) => (
    '<article class="track reveal" data-cat="' + t.cat + '" data-photo="' + t.photo + '" tabindex="-1">' +
      '<figure class="track__img"><picture><source type="image/webp" srcset="assets/photos/' + t.photo + '-720.webp" /><img src="assets/photos/' + t.photo + '-1200.jpg" width="1200" height="750" alt="" loading="lazy" decoding="async" /></picture></figure>' +
      '<div class="track__top"><span class="track__path">~/ ' + t.id + '</span><span class="tag tag--' + t.cat + '">' + t.catLabel + '</span></div>' +
      '<h3 class="track__t">' + t.title + '</h3>' +
      '<p class="pfrow pfrow--problem"><span class="pfrow__k">Problem</span><span>' + t.problem + '</span></p>' +
      '<p class="pfrow pfrow--fix"><span class="pfrow__k">Fix</span><span>' + t.fix + '</span></p>' +
      '<button class="link" type="button" data-track="' + t.id + '">Read the brief <svg aria-hidden="true"><use href="#arrow" /></svg></button>' +
    '</article>'
  )).join('');
  bindFilter('#trackFilter', '.track');

  const trackDialog = $('#trackDialog');
  let currentTrack = null;
  tracksGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-track]');
    if (!btn) return;
    const t = TRACKS.find((x) => x.id === btn.dataset.track);
    currentTrack = t;
    $('#trackCode').textContent = '~/ ' + t.id + ' · ' + t.catLabel;
    $('#trackTitle').textContent = t.title;
    $('#trackBody').innerHTML =
      '<figure class="brief__img"><picture><source type="image/webp" srcset="assets/photos/' + t.photo + '-1200.webp" /><img src="assets/photos/' + t.photo + '-1200.jpg" width="1200" height="750" alt="" decoding="async" /></picture></figure>' +
      '<div class="brief__block brief__block--problem"><h3>Problem</h3><p>' + t.problem + '</p></div>' +
      '<div class="brief__block brief__block--fix"><h3>Fix</h3><p>' + t.fix + '</p></div>' +
      '<div class="brief__block"><h3>Residency &amp; hackathon output</h3><p>' + t.ships + '</p></div>' +
      '<div class="brief__block"><h3>Why this works</h3><p>' + t.why + '</p></div>' +
      '<div class="brief__block"><h3>People needed</h3><ul class="brief__roles">' + t.roles.map((r) => '<li>' + r + '</li>').join('') + '</ul></div>';
    openDialog(trackDialog, btn);
  });
  $('#trackApply').addEventListener('click', () => {
    const t = currentTrack;
    closeDialog(trackDialog, false);
    openApply('fellow', { motivation: t ? 'I would like to work on ' + t.title.toLowerCase() + '. ' : '' });
  });

  /* ---------- Dialog helpers ---------- */
  let lastTrigger = null;
  function openDialog(dlg, trigger) {
    lastTrigger = trigger || document.activeElement;
    if (!dlg.open) dlg.showModal();
    document.body.classList.add('has-modal');
  }
  function closeDialog(dlg, restore) {
    if (dlg.open) dlg.close();
    if (restore !== false && lastTrigger && document.contains(lastTrigger)) lastTrigger.focus({ preventScroll: true });
  }
  $$('dialog.modal').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) closeDialog(dlg);
      if (e.target.closest('[data-close]')) closeDialog(dlg);
    });
    dlg.addEventListener('close', () => {
      if (!$$('dialog.modal').some((d) => d.open)) document.body.classList.remove('has-modal');
    });
  });

  /* ---------- Application form ---------- */
  const applyDialog = $('#applyDialog');
  const form = $('#applyForm');
  const done = $('#applyDone');
  const formError = $('#formError');
  const submitBtn = $('#applySubmit');
  const roleTabs = $$('[data-role-tab]');
  let role = 'fellow';

  function setRole(next) {
    role = next;
    form.elements.role.value = next;
    roleTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.roleTab === next)));
    $$('.form__set', form).forEach((fs) => {
      const on = fs.dataset.for === next;
      fs.hidden = !on;
      fs.disabled = !on;
    });
    const c = ROLE_COPY[next];
    $('#applyKicker').textContent = c.kicker;
    $('#applyTitle').textContent = c.title;
    submitBtn.firstChild.textContent = c.submit + ' ';
    formError.textContent = '';
  }
  roleTabs.forEach((t) => t.addEventListener('click', () => setRole(t.dataset.roleTab)));
  $('.seg').addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const i = roleTabs.findIndex((t) => t.dataset.roleTab === role);
    const n = roleTabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + roleTabs.length) % roleTabs.length];
    setRole(n.dataset.roleTab);
    n.focus();
  });

  function activeSet() { return $('.form__set[data-for="' + role + '"]', form); }

  function openApply(nextRole, preset, trigger) {
    form.hidden = false;
    done.hidden = true;
    $('.seg').hidden = false;
    setRole(nextRole || 'fellow');
    const set = activeSet();
    if (preset) {
      if (preset.circuit) { const s = $('[name="circuit"]', set); if (s) s.value = preset.circuit; }
      if (preset.interest) { const s = $('[name="interest"]', set); if (s) s.value = preset.interest; }
      if (preset.motivation) { const s = $('[name="motivation"]', set); if (s && !s.value) s.value = preset.motivation; }
    }
    openDialog(applyDialog, trigger);
    const first = $('input:not([type=hidden]):not(.hp), select, textarea', set);
    if (first && window.matchMedia('(min-width: 641px)').matches) first.focus();
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-open="apply"]');
    if (!t) return;
    e.preventDefault();
    openApply(t.dataset.role, { circuit: t.dataset.circuit, interest: t.dataset.interest }, t);
  });

  const MESSAGES = {
    valueMissing: 'This field is required.',
    typeMismatchemail: 'Enter a valid email address, like name@example.com.',
    typeMismatchurl: 'Enter a full link, like https://github.com/you.'
  };
  function fieldMessage(el) {
    if (el.validity.valueMissing) return el.type === 'checkbox' ? 'Please confirm to continue.' : MESSAGES.valueMissing;
    if (el.validity.typeMismatch) return MESSAGES['typeMismatch' + el.type] || 'Check this field.';
    return '';
  }
  function setFieldError(el, msg) {
    const wrap = el.closest('.field, .check');
    let err = wrap && $('.field__err', wrap);
    if (msg) {
      el.setAttribute('aria-invalid', 'true');
      if (wrap && !err) {
        err = document.createElement('span');
        err.className = 'field__err';
        err.id = el.id ? el.id + '-err' : '';
        wrap.appendChild(err);
        if (err.id) el.setAttribute('aria-describedby', err.id);
      }
      if (err) err.textContent = msg;
    } else {
      el.removeAttribute('aria-invalid');
      if (err) err.remove();
      el.removeAttribute('aria-describedby');
    }
  }
  form.addEventListener('blur', (e) => {
    const el = e.target;
    if (el.type === 'url' && el.value && !/^https?:\/\//i.test(el.value.trim())) el.value = 'https://' + el.value.trim();
    if (el.hasAttribute('aria-invalid')) setFieldError(el, fieldMessage(el));
  }, true);
  form.addEventListener('input', (e) => {
    if (e.target.hasAttribute('aria-invalid')) setFieldError(e.target, fieldMessage(e.target));
  });
  form.addEventListener('change', (e) => {
    if (e.target.hasAttribute('aria-invalid')) setFieldError(e.target, fieldMessage(e.target));
  });

  function collect(container) {
    const data = {};
    $$('input, select, textarea', container).forEach((el) => {
      if (!el.name || el.matches(':disabled') || el.classList.contains('hp')) return;
      data[el.name] = el.type === 'checkbox' ? el.checked : el.value.trim();
    });
    return data;
  }
  function summarise(data) {
    const labels = {
      role: 'Applying as', name: 'Name', email: 'Email', organisation: 'Organisation', city: 'City', skill: 'Main skill',
      circuit: 'Circuit', link: 'Link', motivation: 'Motivation', problem: 'Problem', interest: 'Interest', notes: 'Notes', commit: 'Can arrive early & push into hackathons'
    };
    const roleName = { fellow: 'Builder', partner: 'Local group', sponsor: 'Sponsor' };
    return Object.keys(data).filter((k) => data[k] !== '' && data[k] !== undefined).map((k) => {
      let v = data[k];
      if (k === 'role') v = roleName[v];
      if (typeof v === 'boolean') v = v ? 'Yes' : 'No';
      return (labels[k] || k) + ': ' + v;
    }).join('\n');
  }
  async function send(payload) {
    const res = await fetch(CONFIG.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
  }
  function mailtoHref(subject, body) {
    return 'mailto:' + CONFIG.contactEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    formError.textContent = '';
    if (form.elements.company_website.value) return;

    const fields = $$('input, select, textarea', activeSet()).filter((el) => el.willValidate);
    let firstBad = null;
    fields.forEach((el) => {
      const msg = el.checkValidity() ? '' : fieldMessage(el);
      setFieldError(el, msg);
      if (msg && !firstBad) firstBad = el;
    });
    if (firstBad) {
      formError.textContent = 'A few fields need your attention.';
      firstBad.focus();
      return;
    }

    const data = collect(form);
    const payload = Object.assign({ type: 'application', submittedAt: new Date().toISOString(), page: location.href }, data);
    const c = ROLE_COPY[role];
    const fallback = $('#doneFallback');

    if (CONFIG.formEndpoint) {
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('aria-busy', 'true');
      try {
        await send(payload);
        fallback.hidden = true;
        $('#doneTitle').textContent = c.done;
        $('#doneText').textContent = c.doneText;
        showDone();
        form.reset();
      } catch (err) {
        formError.textContent = 'We could not send that. Check your connection and try again.';
      } finally {
        submitBtn.classList.remove('is-loading');
        submitBtn.removeAttribute('aria-busy');
      }
      return;
    }

    const text = summarise(data);
    $('#donePre').textContent = text;
    const mail = $('#doneMail');
    if (CONFIG.contactEmail) {
      mail.hidden = false;
      mail.href = mailtoHref('Plyavi · ' + c.title, text);
    } else {
      mail.hidden = true;
    }
    fallback.hidden = false;
    $('#doneTitle').textContent = 'One last step.';
    $('#doneText').textContent = CONFIG.contactEmail
      ? 'Send these details to the Plyavi team by email to complete your submission.'
      : 'Copy these details and send them to the Plyavi team to complete your submission.';
    showDone();
  });

  function showDone() {
    form.hidden = true;
    $('.seg').hidden = true;
    done.hidden = false;
    $('#applyKicker').textContent = ROLE_COPY[role].kicker;
    $('#applyTitle').textContent = role === 'fellow' ? 'Application' : role === 'partner' ? 'Your problem' : 'Partnership';
    const heading = $('.done__t', done);
    heading.setAttribute('tabindex', '-1');
    heading.focus();
  }

  $('#doneCopy').addEventListener('click', () => copy($('#donePre').textContent));

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    toast('Copied to clipboard');
  }

  const toastEl = $('#toast');
  let toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-on'), 2400);
  }

  /* ---------- Notify form ---------- */
  const notify = $('#notifyForm');
  const notifyEmail = $('#notifyEmail');
  const notifyMsg = $('#notifyMsg');
  notify.addEventListener('submit', async (e) => {
    e.preventDefault();
    notifyMsg.classList.remove('is-error');
    if (!notifyEmail.checkValidity()) {
      notifyEmail.setAttribute('aria-invalid', 'true');
      notifyMsg.classList.add('is-error');
      notifyMsg.textContent = notifyEmail.value ? 'That email does not look right.' : 'Add your email first.';
      notifyEmail.focus();
      return;
    }
    notifyEmail.removeAttribute('aria-invalid');
    const email = notifyEmail.value.trim();
    if (CONFIG.formEndpoint) {
      const btn = $('button', notify);
      btn.classList.add('is-loading');
      try {
        await send({ type: 'waitlist', email: email, submittedAt: new Date().toISOString() });
        notifyMsg.textContent = 'You are on the list. We will write when the next city opens.';
        notify.reset();
      } catch (err) {
        notifyMsg.classList.add('is-error');
        notifyMsg.textContent = 'We could not add you just now. Please try again.';
      } finally {
        btn.classList.remove('is-loading');
      }
    } else if (CONFIG.contactEmail) {
      window.location.href = mailtoHref('Notify me: next Plyavi host city', 'Please add ' + email + ' to the Plyavi updates list.');
      notifyMsg.textContent = 'Your email app should open with the request ready to send.';
    } else {
      notifyMsg.classList.add('is-error');
      notifyMsg.textContent = 'Sign-ups open shortly. Please check back soon.';
    }
  });
  notifyEmail.addEventListener('input', () => {
    if (notifyEmail.hasAttribute('aria-invalid') && notifyEmail.checkValidity()) {
      notifyEmail.removeAttribute('aria-invalid');
      notifyMsg.textContent = '';
    }
  });

  /* ---------- FAQ: one open at a time ---------- */
  const qas = $$('#faqList .qa');
  qas.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) qas.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal, .squiggle');
  if ('IntersectionObserver' in window && !reduceMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.15 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Background videos: play only while visible ---------- */
  const autoVideos = $$('video[data-autoplay]');
  function setToggle(btn, playing) {
    if (!btn) return;
    btn.classList.toggle('is-paused', !playing);
    btn.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
  }
  if ('IntersectionObserver' in window) {
    const vio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        const v = en.target;
        if (en.isIntersecting && !reduceMotion.matches && !v.dataset.userPaused) {
          const p = v.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          v.pause();
        }
      });
    }, { threshold: 0.2 });
    autoVideos.forEach((v) => vio.observe(v));
  }
  autoVideos.forEach((v) => {
    const btn = v.parentElement.querySelector('[data-video-toggle]');
    v.addEventListener('play', () => setToggle(btn, true));
    v.addEventListener('pause', () => setToggle(btn, false));
    setToggle(btn, false);
    if (btn) btn.addEventListener('click', () => {
      if (v.paused) { delete v.dataset.userPaused; v.play().catch(() => {}); }
      else { v.dataset.userPaused = '1'; v.pause(); }
    });
  });

  $('#year').textContent = String(new Date().getFullYear());
  onScroll();
})();
