/* Ivana The Art — shared UI: catalog helpers, cards, cart, nav, reveal */
(function () {
  const C = window.CATALOG || [];
  const byId = new Map(C.map(p => [p.id, p]));

  const CATS = [
    { k: 'builder', t: 'PolyGel & <em>Builder Gel</em>', short: 'Builder Gel', d: 'Sculpt, extend and encapsulate. 30 g jars and 60 g PolyGel.', img: 'img/x/polygel-400x400.webp' },
    { k: 'acrylic', t: 'Acrylic <em>&amp; Monomer</em>', short: 'Acrylic', d: 'Cover and color powders, plus MMA-free liquid.', img: 'img/x/polimers-400x400.webp' },
    { k: 'rubber', t: 'Rubber <em>Base</em>', short: 'Rubber Base', d: 'Self-leveling color bases in 90+ shades.', img: 'img/x/rubber-base-new-400x400.webp' },
    { k: 'gel', t: 'Gel Polish <em>&amp; Prep</em>', short: 'Gel & Prep', d: 'Top, base, primer, dehydrator, glass gel and liners.', img: 'img/x/gel-polish-400x400.webp' },
    { k: 'glitter', t: 'Glitter <em>&amp; Flakes</em>', short: 'Glitter', d: '1 oz jars and curated color collections.', img: 'img/x/gluiter-400x400.webp' },
    { k: 'deco', t: '3D <em>Decoration</em>', short: 'Decoration', d: 'Crystals, charms, metal and porcelain sets.', img: 'img/x/decoration-400x400.webp' },
    { k: 'sticker', t: 'Nail <em>Stickers</em>', short: 'Stickers', d: '5D and floral transfer sheets.', img: 'img/x/sticker-400x400.webp' },
    { k: 'brushes', t: 'Kolinsky <em>Brushes</em>', short: 'Brushes', d: '100% Kolinsky, sizes 2 to 12, plus design sets.', img: 'img/x/kolinsky-air-400x400.webp' },
    { k: 'tools', t: 'Tools <em>&amp; Kits</em>', short: 'Tools', d: 'Files, bits, molds, scissors and pedicure kits.', img: 'img/x/tools-and-others-400x400.webp' }
  ];
  CATS.forEach(c => (c.count = C.filter(p => p.c === c.k).length));

  const money = cents => '$' + (cents / 100).toFixed(2);
  const big = url => url.replace(/-600x600\.(jpe?g|png)$/i, '-1024x1024.$1');
  const spr = (p, cls = 'spr') => `<span class="${cls}" role="img" aria-label="${esc(p.n)}" style="background-image:url(${p.i});background-position:${(p.x % 4) * 100 / 3}% ${Math.floor(p.x / 4) * 100 / 3}%"></span>`;
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  function card(p, opts = {}) {
    const el = document.createElement('article');
    el.className = 'card' + (opts.feat ? ' feat' : '');
    const label = opts.badge || (p.cover ? 'Cover' : '');
    el.innerHTML = `
      <div class="ph">
        ${opts.feat && p.b ? `<img class="in" alt="${esc(p.n)}" decoding="async" src="${p.b}">` : spr(p)}
        ${!p.k ? '<span class="badge out mono">Sold out</span>' : label ? `<span class="badge mono">${esc(label)}</span>` : ''}
        <button class="add" data-add="${p.id}" ${p.k ? '' : 'disabled'}>
          <span>${p.k ? 'Add to bag' : 'Sold out'}</span><span class="mono">${money(p.p)}</span>
        </button>
      </div>
      <div class="meta">
        <span class="nm">${esc(p.n)}</span>
        <span class="pr">${money(p.p)}</span>
        <span class="sp mono">${esc([CATS.find(c => c.k === p.c)?.short, p.s].filter(Boolean).join(' · '))}</span>
      </div>`;
    return el;
  }

  /* ---------------- cart ---------------- */
  const KEY = 'ita-bag-v1';
  let bag = [];
  try { bag = JSON.parse(localStorage.getItem(KEY) || '[]').filter(l => byId.has(l.id)); } catch (e) { bag = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(bag)); } catch (e) {} };

  function mountCart() {
    const scrim = document.createElement('div');
    scrim.className = 'scrim';
    const aside = document.createElement('aside');
    aside.className = 'cart';
    aside.setAttribute('aria-label', 'Shopping bag');
    aside.innerHTML = `
      <div class="hd"><h3>Your bag</h3><button class="mono" data-close>Close</button></div>
      <div class="items"></div>
      <div class="ft">
        <div class="tot"><span class="mono">Subtotal</span><b data-sub>$0.00</b></div>
        <p class="note">Shipping and taxes are calculated at checkout.</p>
        <a class="cta" href="https://ivanatheart.com/cart-2/" data-checkout><span>Checkout</span><span class="arr">→</span></a>
      </div>`;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    document.body.append(scrim, aside, toast);
    scrim.addEventListener('click', closeCart);
    aside.querySelector('[data-close]').addEventListener('click', closeCart);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCart(); });
  }
  function openCart() { document.querySelector('.cart').classList.add('on'); document.querySelector('.scrim').classList.add('on'); renderCart(); }
  function closeCart() { document.querySelector('.cart')?.classList.remove('on'); document.querySelector('.scrim')?.classList.remove('on'); }

  function renderCart() {
    const list = document.querySelector('.cart .items');
    const n = bag.reduce((a, l) => a + l.q, 0);
    document.querySelectorAll('.count').forEach(c => (c.textContent = n));
    if (!list) return;
    if (!bag.length) {
      list.innerHTML = `<div class="empty"><b>Nothing here yet.</b>Start with a builder gel or a brush.<br><br><a class="ulink" href="shop.html">Browse the catalog</a></div>`;
    } else {
      list.innerHTML = bag.map(l => {
        const p = byId.get(l.id);
        return `<div class="ci">
          ${spr(p, 'spr ci-img')}
          <div><div class="nm">${esc(p.n)}</div><div class="sp mono">${esc(p.s || money(p.p))}</div>
            <div class="qty"><button aria-label="Less" data-q="${p.id}" data-d="-1">−</button><span>${l.q}</span><button aria-label="More" data-q="${p.id}" data-d="1">+</button></div></div>
          <div class="rt"><span class="pr">${money(p.p * l.q)}</span><button class="rm" data-rm="${p.id}">Remove</button></div>
        </div>`;
      }).join('');
    }
    const sub = bag.reduce((a, l) => a + byId.get(l.id).p * l.q, 0);
    const s = document.querySelector('[data-sub]');
    if (s) s.textContent = money(sub);
  }

  function add(id) {
    const p = byId.get(id);
    if (!p || !p.k) return;
    const l = bag.find(x => x.id === id);
    l ? l.q++ : bag.push({ id, q: 1 });
    save(); renderCart();
    document.querySelectorAll('.count').forEach(c => { c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); setTimeout(() => c.classList.remove('bump'), 400); });
    const t = document.querySelector('.toast');
    t.innerHTML = `${spr(p, 'spr t-img')}<span>${esc(p.n)} added</span><button data-open-cart>View bag</button>`;
    t.classList.add('on');
    clearTimeout(add._t);
    add._t = setTimeout(() => t.classList.remove('on'), 2800);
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
      // Prototype: the bag lives in the browser. On launch this posts the bag to the WooCommerce Store API.
      e.preventDefault();
      const t = document.querySelector('.toast');
      t.innerHTML = '<span>Preview build — checkout connects to the live store on launch.</span>';
      t.classList.add('on'); clearTimeout(add._t); add._t = setTimeout(() => t.classList.remove('on'), 3200);
      return;
    }
    if (e.target.closest('[data-menu]')) { document.querySelector('.drawer-nav').classList.toggle('open'); }
  });

  /* ---------------- reveal ---------------- */
  function reveal(root = document) {
    const els = root.querySelectorAll('.rv:not(.in)');
    if (!('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  document.addEventListener('DOMContentLoaded', () => {
    mountCart(); renderCart(); reveal();
    requestAnimationFrame(() => document.documentElement.classList.add('loaded'));
  });

  window.ITA = { C, CATS, byId, card, money, big, esc, add, reveal, spr };
})();
