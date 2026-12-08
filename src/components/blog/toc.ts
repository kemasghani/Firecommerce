/**
 * Scrollspy for the post's table of contents ([data-toc]).
 * Where the browser supports scroll-target-group, CSS marks the link (:target-current) and this only mirrors it to
 * aria-current when scrolling ends. Elsewhere an IntersectionObserver on the H2s sets aria-current, which CSS styles.
 */
const toc = document.querySelector<HTMLElement>('[data-toc]');
if (toc) {
  const links = [...toc.querySelectorAll<HTMLAnchorElement>('a')];
  const mark = (current: HTMLAnchorElement | null | undefined) => {
    if (!current) return;
    for (const l of links) l.setAttribute('aria-current', String(l === current));
  };

  if (CSS.supports('scroll-target-group: auto')) {
    toc.dataset.native = '';
    const sync = () => mark(toc.querySelector<HTMLAnchorElement>('a:target-current'));
    sync();
    addEventListener('scrollend', sync);
  } else {
    const byId = new Map(links.map((a) => [decodeURIComponent(a.hash.slice(1)), a]));
    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) mark(byId.get(e.target.id));
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );
    for (const id of byId.keys()) {
      const h = document.getElementById(id);
      if (h) spy.observe(h);
    }
  }
}
