/**
 * PostHog product analytics (project 806405, US cloud), loaded after the page's load event when the browser is idle,
 * at low priority, so it never competes with the LCP image, the film or a tap on the buy button.
 *
 * Privacy (described in the privacy policy, `src/data/company.ts`):
 *  - no cookies: PostHog keeps its ids in sessionStorage, which the browser clears when the tab closes;
 *  - anonymous: no person profiles, we never call identify();
 *  - no session replay or surveys, and Do Not Track is honoured.
 * It runs only on the live domain, so dev, previews and Lighthouse runs on localhost send nothing.
 *
 * `track()` is the one way the site names an event; it queues until PostHog has loaded.
 */

/** The project token: write-only, made for public pages (PostHog: "Safe to use in public apps"). */
const TOKEN = 'phc_yFza32Fi8AsrYVHe9gSkjVvmZPeTrA44mxVBLX7HKnGD';
const API_HOST = 'https://us.i.posthog.com';
const LIVE = /(^|\.)fireecommerce\.com$/;

type Props = Record<string, string | number | boolean | undefined>;
/** The snippet's queue: array.js replays `_i` (init calls) and the pushed method calls once it loads. */
type Stub = unknown[] & { __SV?: number; _i: unknown[][] };
type Win = Window & { posthog?: Stub | { capture: (event: string, props?: Props) => void } };

const win = window as Win;
const enabled = LIVE.test(location.hostname);

export function track(event: string, props?: Props) {
  if (!enabled) return;
  const ph = win.posthog;
  if (ph && 'capture' in ph && typeof ph.capture === 'function') ph.capture(event, props);
  else stub().push(['capture', event, props]);
}

function stub(): Stub {
  if (Array.isArray(win.posthog)) return win.posthog as Stub;
  const s = Object.assign([] as unknown[], { _i: [] as unknown[][], __SV: 1 }) as Stub;
  win.posthog = s;
  return s;
}

function load() {
  const s = stub();
  s._i.push([
    TOKEN,
    {
      api_host: API_HOST,
      defaults: '2026-08-30',
      persistence: 'sessionStorage',
      person_profiles: 'never',
      disable_session_recording: true,
      disable_surveys: true,
      respect_dnt: true,
    },
  ]);
  const script = document.createElement('script');
  script.src = `${API_HOST.replace('.i.posthog.com', '-assets.i.posthog.com')}/static/array.js`;
  script.async = true;
  script.crossOrigin = 'anonymous';
  script.fetchPriority = 'low';
  document.head.append(script);
}

/** Any element with data-track="<event>" sends that event on click, with its data-track-* attributes as properties. */
function delegateClicks() {
  document.addEventListener(
    'click',
    (e) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>('[data-track]');
      if (!el) return;
      const props: Props = { path: location.pathname };
      for (const [k, v] of Object.entries(el.dataset)) {
        if (k.startsWith('track') && k !== 'track') props[k.slice(5).toLowerCase()] = v;
      }
      track(el.dataset.track!, props);
    },
    { capture: true },
  );
}

if (enabled) {
  delegateClicks();
  const idle = (cb: () => void) =>
    'requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 4000 }) : setTimeout(cb, 1500);
  if (document.readyState === 'complete') idle(load);
  else addEventListener('load', () => idle(load), { once: true });
}
