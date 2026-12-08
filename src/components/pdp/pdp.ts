/**
 * Client behaviour for the after-PDP (one module, ~3 KB). Everything is progressive enhancement:
 * the server-rendered page is complete for the default variant without this script.
 *  - gallery: thumbnail ↔ track sync, counter, prev/next
 *  - buy box: variant + purchase mode + quantity → price, stock, CTA, instalments, free-shipping bar
 *  - sticky buy bar once the main CTA leaves the viewport
 *  - mock add-to-cart feedback (no cart is connected in the mockup)
 *  - gallery lightbox, live delivery dates, wishlist/share, back-in-stock, chapter nav
 */
import { money } from '@/data/pdp/format';
import type { Currency, Variant } from '@/data/pdp/types';

interface State {
  currency: Currency;
  options: string[];
  variants: Variant[];
  images: Record<string, number>[];
  imageOrder: number[];
  instalments: number;
  freeShippingOver: number;
  ctaLabel: string;
  eta: [number, number] | null;
}

const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/* ---------------- gallery ---------------- */
const gallery = $<HTMLElement>('[data-gallery]');
let goTo: (i: number) => void = () => {};
if (gallery) {
  const track = $<HTMLElement>('[data-track]', gallery)!;
  const slides = $$<HTMLElement>('[data-slide]', gallery);
  const thumbs = $$<HTMLButtonElement>('[data-thumb]', gallery);
  const count = $<HTMLElement>('[data-count]', gallery);
  const dots = $$<HTMLElement>('[data-dot]', gallery);
  let current = 0;
  const mark = (i: number) => {
    current = i;
    thumbs.forEach((t, k) => (k === i ? t.setAttribute('aria-current', 'true') : t.removeAttribute('aria-current')));
    dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
    if (count) count.textContent = String(i + 1);
  };
  goTo = (i: number) => {
    const n = (i + slides.length) % slides.length;
    track.scrollTo({ left: slides[n]!.offsetLeft - track.offsetLeft, behavior: 'smooth' });
    mark(n);
  };
  thumbs.forEach((t, i) => t.addEventListener('click', () => goTo(i)));
  $('[data-prev]', gallery)?.addEventListener('click', () => goTo(current - 1));
  $('[data-next]', gallery)?.addEventListener('click', () => goTo(current + 1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goTo(current + 1);
    if (e.key === 'ArrowLeft') goTo(current - 1);
  });
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => en.isIntersecting && mark(Number((en.target as HTMLElement).dataset.slide))),
    { root: track, threshold: 0.6 },
  );
  slides.forEach((s) => io.observe(s));

  // lightbox: full-screen, high-res, swipe/arrow keys; its images are lazy so they load on open
  const box = $<HTMLDialogElement>('[data-lightbox]', gallery);
  const lbTrack = $<HTMLElement>('[data-lightbox-track]', gallery);
  if (box && lbTrack) {
    const lbSlides = $$<HTMLElement>('[data-lightbox-slide]', box);
    $$<HTMLButtonElement>('[data-zoom]', gallery).forEach((b) =>
      b.addEventListener('click', () => {
        box.showModal();
        lbTrack.scrollTo({ left: lbSlides[Number(b.dataset.zoom)]!.offsetLeft, behavior: 'instant' });
      }),
    );
    $('[data-lightbox-close]', box)?.addEventListener('click', () => box.close());
    box.addEventListener('click', (e) => e.target === box && box.close());
    box.addEventListener('keydown', (e) => {
      const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (step) lbTrack.scrollBy({ left: step * lbTrack.clientWidth, behavior: 'smooth' });
    });
  }
}

/* ---------------- shared feedback ---------------- */
const toast = (msg: string) => {
  const t = $<HTMLElement>('[data-toast]');
  if (!t) return;
  t.hidden = false;
  t.textContent = msg;
};

/* wishlist + share */
const wish = $<HTMLButtonElement>('[data-wish]');
if (wish) {
  const key = `pdp-wish:${location.pathname}`;
  const set = (on: boolean) => {
    wish.setAttribute('aria-pressed', String(on));
    wish.setAttribute('aria-label', on ? 'Saved to wishlist' : 'Save to wishlist');
  };
  try {
    set(localStorage.getItem(key) === '1');
  } catch {}
  wish.addEventListener('click', () => {
    const on = wish.getAttribute('aria-pressed') !== 'true';
    set(on);
    try {
      on ? localStorage.setItem(key, '1') : localStorage.removeItem(key);
    } catch {}
  });
}
$('[data-share]')?.addEventListener('click', async () => {
  const data = { title: document.title, url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(location.href);
      toast('Link copied.');
    }
  } catch {}
});

/* chapter nav: mark the section in view; keep the active pill visible in the rail */
const chapters = $<HTMLElement>('[data-chapters]');
if (chapters) {
  const rail = $<HTMLElement>('ol', chapters)!;
  const all = $$<HTMLAnchorElement>('a', chapters);
  const mark = (a: HTMLAnchorElement | null | undefined) => {
    if (!a || a.getAttribute('aria-current') === 'true') return;
    all.forEach((l) => l.removeAttribute('aria-current'));
    a.setAttribute('aria-current', 'true');
    rail.scrollTo({ left: a.offsetLeft - rail.clientWidth / 2 + a.clientWidth / 2, behavior: 'smooth' });
  };
  if (CSS.supports('scroll-target-group: auto')) {
    // the browser tracks the chapter in view; mirror it to assistive tech once scrolling settles
    chapters.dataset.native = '';
    const sync = () => mark($<HTMLAnchorElement>('a:target-current', chapters));
    sync();
    addEventListener('scrollend', sync);
  } else {
    const links = new Map(all.map((a) => [a.hash.slice(1), a]));
    const spy = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && mark(links.get(en.target.id))),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    $$<HTMLElement>('[data-chapter]').forEach((s) => spy.observe(s));
  }
}

/* ---------------- buy box ---------------- */
const form = $<HTMLFormElement>('[data-buy]');
if (form) {
  const s = JSON.parse($('[data-state]', form)!.textContent!) as State;
  const fmt = (n: number) => money(Math.round(n * 100) / 100, s.currency);
  const price = $<HTMLElement>('[data-price]', form)!;
  const compare = $<HTMLElement>('[data-compare]', form)!;
  const save = $<HTMLElement>('[data-save]', form)!;
  const inst = $<HTMLElement>('[data-inst]', form);
  const instRow = $<HTMLElement>('[data-inst-row]', form);
  const atc = $<HTMLButtonElement>('[data-atc]', form)!;
  const atcLabel = $<HTMLElement>('[data-atc-label]', form)!;
  const stock = $<HTMLElement>('[data-stock]', form);
  const stockText = $<HTMLElement>('[data-stock-text]', form);
  const express = $<HTMLElement>('[data-express]', form);
  const notify = $<HTMLElement>('[data-notify]', form);
  const qtyInput = $<HTMLInputElement>('[data-qty-input]', form);
  const shipFill = $<HTMLElement>('[data-ship-fill]', form);
  const shipText = $<HTMLElement>('[data-ship-text]', form);
  const sticky = $<HTMLElement>('[data-sticky]');
  const stickyPrice = $<HTMLElement>('[data-sticky-price]');
  const stickySel = $<HTMLElement>('[data-sticky-sel]');
  const stickyBtn = $<HTMLButtonElement>('[data-sticky-btn]');

  const selected = () => s.options.map((_, i) => ($<HTMLInputElement>(`input[data-opt="${i}"]:checked`, form)?.value ?? ''));
  const discount = () => Number($<HTMLInputElement>('input[name="mode"]:checked', form)?.dataset.discount ?? 0);
  const qty = () => Math.max(1, Math.min(99, Number(qtyInput?.value) || 1));

  const match = (sel: string[]) => s.variants.find((x) => x.options.every((o, i) => o === sel[i]));
  /** The shopper changed option `i` to a value with no variant for the other selections: move the other
   *  options to the closest variant that has it (available first), instead of showing a dead combination. */
  const snap = (i: number, sel: string[]) => {
    const withValue = s.variants.filter((x) => x.options[i] === sel[i]);
    const best = withValue.find((x) => x.available) ?? withValue[0];
    best?.options.forEach((val, k) => {
      const input = $<HTMLInputElement>(`input[data-opt="${k}"][value="${CSS.escape(val)}"]`, form);
      if (input) input.checked = true;
    });
  };

  const update = (changedOption?: number) => {
    if (changedOption !== undefined && !match(selected())) snap(changedOption, selected());
    const sel = selected();
    const v = match(sel);
    const unit = (v?.price ?? 0) * (1 - discount());
    const total = unit * qty();
    const available = !!v?.available;

    price.textContent = unit > 0 ? fmt(unit) : 'Price on request';
    // Reference price: compare-at, or the undiscounted price when a subscription discount applies.
    const ref = Math.max(v?.compareAt ?? 0, v?.price ?? 0);
    const saving = v && unit > 0 && ref > unit ? ref - unit : 0;
    compare.hidden = save.hidden = !saving;
    if (saving) {
      compare.textContent = fmt(ref);
      save.textContent = `Save ${fmt(saving)}`;
    }
    if (inst && s.instalments) inst.textContent = fmt(total / s.instalments);
    if (instRow) instRow.hidden = !(total > 0);
    $$<HTMLElement>('[data-mode-price]', form).forEach((el) => (el.textContent = fmt((v?.price ?? 0) * (1 - Number(el.dataset.modePrice)))));
    sel.forEach((val, i) => {
      const out = $(`[data-selected="${i}"]`, form);
      if (out) out.textContent = val;
    });
    // Strike through values that can't be bought together with the other current selections.
    s.options.forEach((_, i) =>
      $$<HTMLInputElement>(`input[data-opt="${i}"]`, form).forEach((input) => {
        const ok = s.variants.some((x) => x.available && x.options.every((o, k) => (k === i ? o === input.value : o === sel[k])));
        input.closest('label')?.classList.toggle('is-out', !ok);
        if (ok) input.removeAttribute('aria-label');
        else input.setAttribute('aria-label', `${input.value} (sold out)`);
      }),
    );
    atc.disabled = !available;
    if (stock) stock.dataset.on = String(available);
    if (stockText) stockText.textContent = available ? 'In stock' : v ? 'Sold out in this option' : 'Unavailable in this combination';
    if (express) express.hidden = !available;
    if (notify) notify.hidden = available;
    atcLabel.textContent = available ? (total > 0 ? `${s.ctaLabel} · ${fmt(total)}` : s.ctaLabel) : v ? 'Sold out' : 'Unavailable';
    if (stickyPrice) stickyPrice.textContent = unit > 0 ? fmt(unit) : '';
    if (stickySel) stickySel.textContent = sel.join(' · ');
    if (stickyBtn) {
      stickyBtn.disabled = !available;
      stickyBtn.textContent = available ? s.ctaLabel : 'Sold out';
    }
    if (s.freeShippingOver && shipFill && shipText) {
      shipFill.style.width = `${Math.min(100, (total / s.freeShippingOver) * 100)}%`;
      shipText.textContent = total >= s.freeShippingOver ? 'You’ve unlocked free shipping' : `${fmt(s.freeShippingOver - total)} away from free shipping`;
    }
    if (changedOption !== undefined) {
      const img = s.images[changedOption]?.[sel[changedOption]!];
      const idx = img ? s.imageOrder.indexOf(img) : -1;
      if (idx >= 0) goTo(idx);
    }
  };

  form.addEventListener('change', (e) => {
    const t = e.target as HTMLInputElement;
    update(t.dataset.opt !== undefined ? Number(t.dataset.opt) : undefined);
  });
  $$<HTMLButtonElement>('[data-qty]', form).forEach((b) =>
    b.addEventListener('click', () => {
      if (!qtyInput) return;
      qtyInput.value = String(Math.max(1, Math.min(99, qty() + Number(b.dataset.qty))));
      update();
    }),
  );
  qtyInput?.addEventListener('input', () => update());
  qtyInput?.addEventListener('change', () => {
    qtyInput.value = String(qty());
    update();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (atc.disabled) return;
    const sel = selected().filter(Boolean).join(' / ');
    toast(`Added ${qty()} ×${sel ? ` ${sel}` : ''} to bag. (Mockup: no cart is connected.)`);
    atcLabel.textContent = 'Added ✓';
    if (stickyBtn) stickyBtn.textContent = 'Added ✓';
    setTimeout(update, 1800);
  });
  $('[data-secondary]', form)?.addEventListener('click', () => toast('Mockup: this opens the store’s booking / enquiry flow.'));
  $$('[data-wallet]', form).forEach((b) => b.addEventListener('click', () => toast('Mockup: this opens Shopify’s express checkout.')));
  $('[data-notify-btn]', form)?.addEventListener('click', () => {
    const email = $<HTMLInputElement>('[data-notify-email]', form)!;
    if (!email.checkValidity() || !email.value) return toast('Enter a valid email address.'), email.focus();
    toast(`We’ll email ${email.value} when it’s back. (Mockup: not sent.)`);
  });

  /* live delivery estimate: business days from today */
  const eta = $<HTMLElement>('[data-eta]', form);
  if (eta && s.eta) {
    const add = (n: number) => {
      const d = new Date();
      while (n > 0) {
        d.setDate(d.getDate() + 1);
        if (d.getDay() % 6) n--;
      }
      return d;
    };
    const f = (d: Date, month: boolean) => d.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', ...(month ? { month: 'short' } : {}) });
    const [a, b] = s.eta.map(add) as [Date, Date];
    eta.textContent = `${f(a, a.getMonth() !== b.getMonth())} – ${f(b, true)}`;
  }

  update();

  /* sticky bar: visible whenever the main CTA is off screen, below the fold on a phone's first screen
     as much as after it has scrolled past, so a buy button is always one tap away */
  if (sticky) {
    new IntersectionObserver(([en]) => {
      const show = !en!.isIntersecting;
      sticky.classList.toggle('is-on', show);
      sticky.inert = !show;
      sticky.setAttribute('aria-hidden', String(!show));
    }).observe(atc);
  }
}

/* In-page links (rating → #reviews) land short because sections above use content-visibility:auto
   and render at their real height only as they scroll past; correct the position once they have. */
$$<HTMLAnchorElement>('a[href^="#"]:not([href="#"])').forEach((a) =>
  a.addEventListener('click', () => {
    const target = document.getElementById(a.hash.slice(1));
    if (target) setTimeout(() => target.scrollIntoView({ block: 'start' }), 350);
  }),
);
