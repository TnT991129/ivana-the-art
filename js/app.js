/* Ivana The Art — shared UI: catalog helpers, product cards, bag, menu */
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

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const money = cents => '$' + (cents / 100).toFixed(2);
  const spr = (p, cls = 'spr') => `<span class="${cls}" role="img" aria-label="${esc(p.n)}" style="background-image:url(${p.i});background-position:${(p.x % 4) * 100 / 3}% ${Math.floor(p.x / 4) * 100 / 3}%"></span>`;
  const specOf = p => [CATS.find(c => c.k === p.c)?.short, p.s].filter(Boolean).join(', ');

  function card(p, opts = {}) {
    const el = document.createElement('article');
    el.className = 'card' + (opts.feat ? ' feat' : '');
    const label = opts.badge || (p.cover ? 'Cover collection' : '');
    el.innerHTML = `
      <div class="ph">
        ${opts.feat && p.b ? `<img alt="${esc(p.n)}" decoding="async" src="${p.b}">` : spr(p)}
        ${!p.k ? '<span class="badge out">Sold out</span>' : label ? `<span class="badge">${esc(label)}</span>` : ''}
      </div>
      <div class="body">
        <h3 class="nm">${esc(p.n)}</h3>
        <p class="sp">${esc(specOf(p))}</p>
        <div class="row">
          <span class="pr">${money(p.p)}</span>
          <button class="add" data-add="${p.id}" ${p.k ? '' : 'disabled'} aria-label="${p.k ? 'Add ' + esc(p.n) + ' to bag' : esc(p.n) + ' is sold out'}">${p.k ? 'Add to bag' : 'Sold out'}</button>
        </div>
      </div>`;
    return el;
  }

  /* ---------------- bag ---------------- */
  const KEY = 'ita-bag-v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || '[]').filter(l => byId.has(l.id)); } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };
  let lastFocus = null;

  function mountCart() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    const aside = document.createElement('aside');
    aside.className = 'cart';
    aside.setAttribute('role', 'dialog');
    aside.setAttribute('aria-modal', 'true');
    aside.setAttribute('aria-labelledby', 'bag-title');
    aside.innerHTML = `
      <div class="hd"><h3 id="bag-title">Your bag</h3><button data-close>Close</button></div>
      <div class="items"></div>
      <div class="ft">
        <div class="tot"><span>Subtotal</span><b data-sub>$0.00</b></div>
        <p class="note-s">Shipping and taxes are calculated at checkout.</p>
        <button class="btn" data-checkout>Check out</button>
      </div>`;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.append(scrim, aside, toast);
    scrim.addEventListener('click', closeCart);
    aside.querySelector('[data-close]').addEventListener('click', closeCart);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeCart(); document.querySelector('.drawer-nav')?.classList.remove('open'); }
      if (e.key === 'Tab' && aside.classList.contains('on')) {
        const f = aside.querySelectorAll('button:not([disabled]),a[href]');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function openCart() {
    lastFocus = document.activeElement;
    const a = document.querySelector('.cart');
    a.classList.add('on'); document.querySelector('.scrim').classList.add('on'); renderCart();
    setTimeout(() => a.querySelector('[data-close]').focus(), 50);
  }
  function closeCart() {
    const a = document.querySelector('.cart');
    if (!a || !a.classList.contains('on')) return;
    a.classList.remove('on'); document.querySelector('.scrim').classList.remove('on');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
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
          <div><div class="nm">${esc(p.n)}</div><div class="sp">${esc(p.s || money(p.p) + ' each')}</div>
            <div class="qty"><button aria-label="Remove one ${esc(p.n)}" data-q="${p.id}" data-d="-1">−</button><span aria-label="Quantity">${l.q}</span><button aria-label="Add one more ${esc(p.n)}" data-q="${p.id}" data-d="1">+</button></div></div>
          <div class="rt"><span class="pr">${money(p.p * l.q)}</span><button class="rm" data-rm="${p.id}">Remove</button></div>
        </div>`;
      }).join('');
    }
    const sub = bag.reduce((a, l) => a + byId.get(l.id).p * l.q, 0);
    const s = document.querySelector('[data-sub]');
    if (s) s.textContent = money(sub);
  }

  function toast(html, ms = 2800) {
    const t = document.querySelector('.toast');
    t.innerHTML = html;
    t.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove('on'), ms);
  }

  function add(id) {
    const p = byId.get(id);
    if (!p || !p.k) return;
    const l = bag.find(x => x.id === id);
    l ? l.q++ : bag.push({ id, q: 1 });
    save(); renderCart();
    document.querySelectorAll('.count').forEach(c => { c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 600); });
    toast(`${spr(p, 'spr t-img')}<span>Added to bag: ${esc(p.n)}</span><button data-open-cart>View bag</button>`);
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { e.preventDefault(); add(+a.dataset.add); return; }
    if (e.target.closest('[data-open-cart]')) { e.preventDefault(); document.querySelector('.toast')?.classList.remove('on'); openCart(); return; }
    const q = e.target.closest('[data-q]');
    if (q) {
      const l = bag.find(x => x.id === +q.dataset.q);
      if (l) { l.q += +q.dataset.d; if (l.q < 1) bag = bag.filter(x => x !== l); save(); renderCart(); }
      return;
    }
    const rm = e.target.closest('[data-rm]');
    if (rm) { bag = bag.filter(x => x.id !== +rm.dataset.rm); save(); renderCart(); return; }
    if (e.target.closest('[data-checkout]')) {
      // The bag lives in the browser for now. On launch, checkout posts it to the WooCommerce Store API.
      e.preventDefault();
      toast('<span>Checkout isn’t connected in this preview yet.</span>', 3200);
      return;
    }
    const m = e.target.closest('[data-menu]');
    if (m) {
      const d = document.querySelector('.drawer-nav');
      const open = d.classList.toggle('open');
      d.setAttribute('aria-hidden', String(!open));
      document.querySelectorAll('[data-menu]').forEach(b => b.setAttribute('aria-expanded', String(open)));
    }
  });

  document.addEventListener('DOMContentLoaded', () => { mountCart(); renderCart(); });

  window.ITA = { C, CATS, byId, card, money, esc, add, spr, specOf };
})();
