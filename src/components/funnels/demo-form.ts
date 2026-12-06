/**
 * Demo lead forms (no backend). Interface: `enhanceDemoForm(form)`.
 * - Native constraint validation does the work; we only add "pick at least one" for checkbox groups
 *   (`<fieldset data-require-one>`), which HTML can't express.
 * - On a valid submit we show the form's `[data-form-success]` panel (role="status") and move focus to it.
 * Without JS the form still validates natively; it just has nowhere to post.
 */

const GROUP_MSG = 'Please choose at least one option.';

function syncGroup(group: HTMLFieldSetElement) {
  const boxes = [...group.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
  const ok = boxes.some((b) => b.checked);
  boxes[0]?.setCustomValidity(ok ? '' : GROUP_MSG);
}

/** Validates every control inside `scope`, reports the first problem, and returns whether all passed. */
export function validate(scope: ParentNode): boolean {
  scope.querySelectorAll<HTMLFieldSetElement>('fieldset[data-require-one]').forEach(syncGroup);
  const controls = scope.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
    'input, select, textarea',
  );
  for (const c of controls) {
    if (!c.checkValidity()) {
      c.reportValidity();
      return false;
    }
  }
  return true;
}

export function enhanceDemoForm(form: HTMLFormElement) {
  // We report validity ourselves so checkbox groups are checked too.
  form.noValidate = true;
  form.addEventListener('change', (e) => {
    const group = (e.target as Element).closest<HTMLFieldSetElement>('fieldset[data-require-one]');
    if (group) syncGroup(group);
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(form)) return;

    // A real endpoint plugs in here, e.g.:
    //   await fetch('/api/leads', { method: 'POST', body: new FormData(form) });
    // (HubSpot Forms API, a serverless function, or your CRM's webhook.)

    const body = form.querySelector<HTMLElement>('[data-form-body]');
    const success = form.querySelector<HTMLElement>('[data-form-success]');
    if (!success) return;
    if (body) body.hidden = true;
    success.hidden = false;
    success.focus({ preventScroll: true });
    success.scrollIntoView({ block: 'center' });
  });
}
