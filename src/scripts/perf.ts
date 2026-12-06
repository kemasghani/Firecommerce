/**
 * Non-critical runtime work, deferred until the browser is idle so it never competes with LCP/INP:
 *  1. Core Web Vitals field monitoring (LCP, INP, CLS, FCP, TTFB) via the `web-vitals` library,
 *     loaded lazily. It only loads in dev or when PUBLIC_VITALS_ENDPOINT is set.
 *  2. Service-worker registration (production only) for repeat-visit caching.
 */

type Metric = { name: string; value: number; rating: string; id: string; navigationType?: string };

const endpoint: string | undefined = import.meta.env.PUBLIC_VITALS_ENDPOINT;

function report(metric: Metric) {
  const body = JSON.stringify({
    name: metric.name,
    value: Math.round(metric.name === 'CLS' ? metric.value * 1000 : metric.value) / (metric.name === 'CLS' ? 1000 : 1),
    rating: metric.rating,
    id: metric.id,
    navigationType: metric.navigationType,
    page: location.pathname,
  });
  if (endpoint) {
    // sendBeacon survives page unload; fall back to keepalive fetch.
    if (!navigator.sendBeacon?.(endpoint, body)) {
      fetch(endpoint, { method: 'POST', body, keepalive: true, headers: { 'content-type': 'application/json' } });
    }
  } else {
    console.info(`[vitals] ${metric.name}=${metric.value.toFixed(metric.name === 'CLS' ? 3 : 0)} (${metric.rating})`);
  }
}

async function startVitals() {
  if (!endpoint && !import.meta.env.DEV) return;
  // Observers use `buffered: true`, so loading late still captures LCP/CLS from page start.
  const { onCLS, onINP, onLCP, onFCP, onTTFB } = await import('web-vitals');
  onCLS(report);
  onINP(report);
  onLCP(report);
  onFCP(report);
  onTTFB(report);
}

const idle = (cb: () => void) =>
  'requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 1500);

/**
 * The SW only speeds up *repeat* visits, but its first install costs ~1 s of main-thread time
 * on a throttled mobile CPU. So on a first visit we wait for the first real interaction, which keeps
 * it off the critical load path (TBT/INP). Once a SW already controls the page, re-registering is a cheap
 * update check, so that runs on idle.
 */
function registerServiceWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const register = () =>
    idle(() => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
        /* non-fatal: the site works the same without it */
      });
    });
  if (navigator.serviceWorker.controller) return register();
  const events = ['pointerdown', 'keydown', 'scroll'] as const;
  const once = () => {
    events.forEach((e) => removeEventListener(e, once));
    register();
  };
  events.forEach((e) => addEventListener(e, once, { once: true, passive: true }));
}

const boot = () => {
  registerServiceWorker();
  idle(startVitals);
};

if (document.readyState === 'complete') boot();
else addEventListener('load', boot, { once: true });
