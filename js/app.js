/* Ivana The Art — shared UI: catalog helpers, product cards, quick view, bag, menu */
(function () {
  document.documentElement.classList.add('js');
  const C = window.CATALOG || [];
  const byId = new Map(C.map(p => [p.id, p]));

  const CATS = [
    { k: 'builder', t: 'Builder gel & PolyGel', short: 'Builder gel', d: 'Sculpt, extend and encapsulate. 30 g jars, 60 g tubes.', img: 'img/x/polygel-400x400.webp' },
    { k: 'acrylic', t: 'Acrylic & monomer', short: 'Acrylic', d: 'Cover and color powders, plus MMA-free liquid.', img: 'img/x/polimers-400x400.webp' },
    { k: 'rubber', t: 'Rubber base', short: 'Rubber base', d: 'Self-leveling color bases in more than 90 shades.', img: 'img/x/rubber-base-new-400x400.webp' },
    { k: 'gel', t: 'Gel polish & prep', short: 'Gel & prep', d: 'Top and base coats, primer, dehydrator, liners.', img: 'img/x/gel-polish-400x400.webp' },
    { k: 'glitter', t: 'Glitter & flakes', short: 'Glitter', d: '1 oz jars and color collections.', img: 'img/x/gluiter-400x400.webp' },
    { k: 'deco', t: '3D decoration', short: 'Decoration', d: 'Crystals, charms, metal and porcelain sets.', img: 'img/x/decoration-400x400.webp' },
    { k: 'sticker', t: 'Nail stickers', short: 'Stickers', d: '5D and floral transfer sheets.', img: 'img/x/sticker-400x400.webp' },
    { k: 'brushes', t: 'Kolinsky brushes', short: 'Brushes', d: '100% Kolinsky in sizes 2 to 12, plus design sets.', img: 'img/x/kolinsky-air-400x400.webp' },
    { k: 'tools', t: 'Tools & kits', short: 'Tools', d: 'Files, bits, molds, scissors and pedicure kits.', img: 'img/x/tools-and-others-400x400.webp' }
  ];
  CATS.forEach(c => (c.count = C.filter(p => p.c === c.k).length));
  const catOf = p => CATS.find(c => c.k === p.c);

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const money = cents => '$' + (cents / 100).toFixed(2);
  const spr = (p, cls = 'spr') => `<span class="${cls}" role="img" aria-label="${esc(p.n)}" style="background-image:url(${p.i});background-position:${(p.x % 4) * 100 / 3}% ${Math.floor(p.x / 4) * 100 / 3}%"></span>`;
  // spec line: size first; the category only when the name doesn't already say it
  const specOf = p => {
    const c = catOf(p);
    const says = c && p.n.toLowerCase().includes(c.short.toLowerCase().split(' ')[0]);
    return [says ? '' : c?.short, p.s].filter(Boolean).join(', ');
  };

  function card(p, opts = {}) {
    const el = document.createElement('article');
    el.className = 'card' + (opts.feat ? ' feat' : '');
    const label = opts.badge || (p.cover ? 'Cover collection' : '');
    el.innerHTML = `
      <button class="ph" data-quick="${p.id}" aria-label="Quick view: ${esc(p.n)}" tabindex="-1">
        ${opts.feat && p.b ? `<img alt="" decoding="async" src="${p.b}">` : spr(p)}
        ${!p.k ? '<span class="badge out">Sold out</span>' : label ? `<span class="badge">${esc(label)}</span>` : ''}
      </button>
      <div class="body">
        <h3 class="nm"><button data-quick="${p.id}">${esc(p.n)}</button></h3>
        ${specOf(p) ? `<p class="sp">${esc(specOf(p))}</p>` : ''}
        <div class="row">
          <span class="pr">${money(p.p)}</span>
          <button class="add" data-add="${p.id}" ${p.k ? '' : 'disabled'} aria-label="${p.k ? 'Add ' + esc(p.n) + ' to bag' : esc(p.n) + ' is sold out'}">${p.k ? 'Add to bag' : 'Sold out'}</button>
        </div>
      </div>`;
    return el;
  }

  /* ---------- focus helpers for every overlay ---------- */
  const focusables = el => [...el.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select')].filter(x => x.offsetParent !== null || x === document.activeElement);
  function trapTab(el, e) {
    const f = focusables(el);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  let open = null;          // the overlay that owns focus: 'cart' | 'quick' | 'menu'
  const returnTo = {};

  /* ---------------- bag ---------------- */
  const KEY = 'ita-bag-v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || '[]').filter(l => byId.has(l.id)); } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };
  let removed = null;

  function mount() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    const cart = document.createElement('aside');
    cart.className = 'cart';
    cart.setAttribute('role', 'dialog');
    cart.setAttribute('aria-modal', 'true');
    cart.setAttribute('aria-labelledby', 'bag-title');
    cart.innerHTML = `
      <div class="hd"><h2 id="bag-title">Your bag</h2><button data-close>Close</button></div>
      <div class="items"></div>
      <div class="ft">
        <div class="tot"><span>Subtotal</span><b data-sub>$0.00</b></div>
        <p class="note-s">Shipping and taxes are calculated at checkout.</p>
        <button class="btn" data-checkout>Check out</button>
      </div>`;
    const quick = document.createElement('aside');
    quick.className = 'qv';
    quick.setAttribute('role', 'dialog');
    quick.setAttribute('aria-modal', 'true');
    quick.setAttribute('aria-labelledby', 'qv-title');
    const toastEl = document.createElement('div');
    toastEl.className = 'toast';
    toastEl.setAttribute('role', 'status');
    document.body.append(scrim, cart, quick, toastEl);

    scrim.addEventListener('click', closeAll);
    toastEl.addEventListener('mouseenter', () => clearTimeout(toast._t));
    toastEl.addEventListener('focusin', () => clearTimeout(toast._t));
    toastEl.addEventListener('mouseleave', () => hideToastSoon(2500));

    // menu: every category, plus search
    const mc = document.querySelector('[data-drawer-cats]');
    if (mc) mc.innerHTML = CATS.map(c => `<a href="shop.html#${c.k}">${esc(c.short)} <span>${c.count}</span></a>`).join('');
    document.querySelectorAll('.drawer-nav a').forEach(a => a.addEventListener('click', () => closeMenu(false)));
    addEventListener('hashchange', () => closeMenu(false));

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && open) { e.preventDefault(); closeAll(); }
      if (e.key === 'Tab' && open) trapTab(document.querySelector(open === 'cart' ? '.cart' : open === 'quick' ? '.qv' : '.drawer-nav'), e);
      if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && !open) {
        const q = document.getElementById('q');
        if (q) { e.preventDefault(); q.focus(); }
      }
    });
  }

  function show(name, el, focusSel) {
    if (open && open !== name) hide(open, false);
    returnTo[name] = document.activeElement;
    open = name;
    el.classList.add('on');
    if (name !== 'menu') document.querySelector('.scrim').classList.add('on');
    setTimeout(() => (el.querySelector(focusSel) || el).focus(), 30);
  }
  function hide(name, restore = true) {
    const el = document.querySelector(name === 'cart' ? '.cart' : name === 'quick' ? '.qv' : '.drawer-nav');
    if (!el) return;
    el.classList.remove('on', 'open');
    document.querySelector('.scrim')?.classList.remove('on');
    if (name === 'menu') syncMenu(false);
    if (open === name) open = null;
    if (restore && returnTo[name]?.focus) returnTo[name].focus();
  }
  const closeAll = () => { if (open) hide(open); };

  const openCart = () => { renderCart(); show('cart', document.querySelector('.cart'), '[data-close]'); };

  /* ---------- menu ---------- */
  function syncMenu(on) {
    const d = document.querySelector('.drawer-nav');
    d.classList.toggle('open', on);
    d.setAttribute('aria-hidden', String(!on));
    document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', String(on)));
  }
  function openMenu() { syncMenu(true); show('menu', document.querySelector('.drawer-nav'), '.top button'); }
  function closeMenu(restore = true) { if (open === 'menu') hide('menu', restore); else syncMenu(false); }

  /* ---------- quick view ---------- */
  function openQuick(id) {
    const p = byId.get(id);
    if (!p) return;
    const c = catOf(p);
    const q = document.querySelector('.qv');
    q.innerHTML = `
      <div class="hd"><span class="muted">${esc(c?.t || '')}</span><button data-close>Close</button></div>
      <div class="qv-body">
        <div class="qv-ph">${p.b ? `<img src="${p.b}" alt="${esc(p.n)}">` : spr(p)}</div>
        <div class="qv-info">
          <h2 id="qv-title" class="display">${esc(p.n)}</h2>
          <p class="qv-pr">${money(p.p)}${p.s ? `<span class="muted">${esc(p.s)}</span>` : ''}</p>
          <p class="muted">${esc(c?.d || '')}</p>
          <p class="qv-stock ${p.k ? 'in' : 'out'}">${p.k ? 'In stock' : 'Sold out'}</p>
          ${p.k ? `<div class="qv-buy">
            <div class="qty big"><button type="button" data-qv-d="-1" aria-label="One less" disabled>−</button><input id="qv-n" type="number" inputmode="numeric" min="1" max="99" value="1" aria-label="Quantity"><button type="button" data-qv-d="1" aria-label="One more">+</button></div>
            <button class="btn" data-qv-add="${p.id}">Add 1 to bag</button>
          </div>` : ''}
          <a class="link" href="shop.html#${p.c}">More ${esc(c?.short.toLowerCase() || 'products')}</a>
        </div>
      </div>`;
    const n = q.querySelector('#qv-n');
    const sync = () => {
      if (!n) return;
      let v = Math.max(1, Math.min(99, parseInt(n.value, 10) || 1));
      if (String(v) !== n.value && document.activeElement !== n) n.value = v;
      q.querySelector('[data-qv-d="-1"]').disabled = v <= 1;
      q.querySelector('[data-qv-add]').textContent = `Add ${v} to bag`;
      return v;
    };
    n?.addEventListener('input', sync);
    n?.addEventListener('change', () => { n.value = sync(); });
    q._sync = sync;
    show('quick', q, n ? '#qv-n' : '[data-close]');
  }

  function renderCart() {
    const list = document.querySelector('.cart .items');
    const n = bag.reduce((a, l) => a + l.q, 0);
    document.querySelectorAll('.count').forEach(c => (c.textContent = n));
    if (!list) return;
    if (!bag.length) {
      list.innerHTML = `<div class="empty"><b>Your bag is empty</b>Add a builder gel, a brush or a rubber base to start an order.<br><br><a class="link" href="shop.html">Shop the catalog</a></div>`;
    } else {
      list.innerHTML = bag.map(l => {
        const p = byId.get(l.id);
        return `<div class="ci">
          ${spr(p, 'spr ci-img')}
          <div><div class="nm">${esc(p.n)}</div><div class="sp">${money(p.p)} each${p.s ? ', ' + esc(p.s) : ''}</div>
            <div class="qty"><button aria-label="One less ${esc(p.n)}" data-q="${p.id}" data-d="-1" ${l.q <= 1 ? 'disabled' : ''}>−</button><input type="number" inputmode="numeric" min="1" max="99" value="${l.q}" data-qn="${p.id}" aria-label="Quantity of ${esc(p.n)}"><button aria-label="One more ${esc(p.n)}" data-q="${p.id}" data-d="1">+</button></div></div>
          <div class="rt"><span class="pr">${money(p.p * l.q)}</span><button class="rm" data-rm="${p.id}">Remove</button></div>
        </div>`;
      }).join('');
      list.querySelectorAll('[data-qn]').forEach(inp => inp.addEventListener('change', () => {
        const l = bag.find(x => x.id === +inp.dataset.qn);
        if (l) { l.q = Math.max(1, Math.min(99, parseInt(inp.value, 10) || 1)); save(); renderCart(); list.querySelector(`[data-qn="${l.id}"]`)?.focus(); }
      }));
    }
    const sub = bag.reduce((a, l) => a + byId.get(l.id).p * l.q, 0);
    const s = document.querySelector('[data-sub]');
    if (s) s.textContent = money(sub);
  }

  function hideToastSoon(ms) { clearTimeout(toast._t); toast._t = setTimeout(() => document.querySelector('.toast')?.classList.remove('on'), ms); }
  function toast(html, ms = 5000) {
    const t = document.querySelector('.toast');
    t.innerHTML = html;
    t.classList.add('on');
    hideToastSoon(ms);
  }

  function add(id, n = 1) {
    const p = byId.get(id);
    if (!p || !p.k) return;
    const l = bag.find(x => x.id === id);
    l ? (l.q = Math.min(99, l.q + n)) : bag.push({ id, q: n });
    save(); renderCart();
    document.querySelectorAll('.count').forEach(c => { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 600); });
    toast(`${spr(p, 'spr t-img')}<span>Added to bag: ${n > 1 ? n + ' × ' : ''}${esc(p.n)}</span><button data-open-cart>View bag</button>`);
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(+a.dataset.add); return; }
    const qa = e.target.closest('[data-qv-add]');
    if (qa) { const v = document.querySelector('.qv')._sync() || 1; hide('quick'); add(+qa.dataset.qvAdd, v); return; }
    const qd = e.target.closest('[data-qv-d]');
    if (qd) { const n = document.getElementById('qv-n'); n.value = Math.max(1, Math.min(99, (+n.value || 1) + +qd.dataset.qvD)); document.querySelector('.qv')._sync(); return; }
    const qk = e.target.closest('[data-quick]');
    if (qk) { e.preventDefault(); openQuick(+qk.dataset.quick); return; }
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); document.querySelector('.toast')?.classList.remove('on'); openCart(); return; }
    if (e.target.closest('.cart [data-close], .qv [data-close]')) { closeAll(); return; }
    const q = e.target.closest('[data-q]');
    if (q) {
      const l = bag.find(x => x.id === +q.dataset.q);
      if (l) { l.q = Math.max(1, Math.min(99, l.q + +q.dataset.d)); save(); renderCart(); document.querySelector(`[data-q="${l.id}"][data-d="${q.dataset.d}"]:not([disabled])`)?.focus(); }
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) {
      const i = bag.findIndex(x => x.id === +rm.dataset.rm);
      if (i > -1) {
        removed = { line: bag[i], i };
        bag.splice(i, 1); save(); renderCart();
        toast(`<span>Removed ${esc(byId.get(removed.line.id).n)}</span><button data-undo>Undo</button>`, 6000);
        document.querySelector('.cart [data-close]')?.focus();
      }
      return;
    }
    if (e.target.closest('[data-undo]')) {
      if (removed && !bag.some(x => x.id === removed.line.id)) { bag.splice(removed.i, 0, removed.line); save(); renderCart(); }
      removed = null;
      document.querySelector('.toast')?.classList.remove('on');
      return;
    }
    if (e.target.closest('[data-checkout]')) {
      // The bag lives in the browser for now. On launch, checkout posts it to the WooCommerce Store API.
      e.preventDefault();
      toast('<span>Checkout isn’t connected in this preview yet.</span>', 4000);
      return;
    }
    const m = e.target.closest('[data-menu]');
    if (m) { open === 'menu' ? closeMenu() : openMenu(); }
  });

  document.addEventListener('DOMContentLoaded', () => { mount(); renderCart(); });

  window.ITA = { C, CATS, byId, card, money, esc, add, spr, specOf, openQuick };
})();
