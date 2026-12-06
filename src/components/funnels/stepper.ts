/**
 * Turns a long native form into a one-step-at-a-time flow. Interface: `createStepper(form, { onChange })`.
 *
 * Markup contract (everything still works as one long form without JS):
 * - `[data-step]`          each step (usually a <fieldset>); its `[data-step-title]` gets focus on change
 * - `[data-step-nav]`      JS-only chrome (progress, back button), `hidden` until enhanced
 * - `[data-step-back]`     type="button"
 * - `[data-step-submit]`   the form's single submit button; its label switches between
 *                          `data-next-label` and `data-done-label`
 *
 * Submitting (button or Enter) on any step but the last validates that step and advances instead.
 * On the last step the submit event goes through to the page's own handler.
 */

/** Native constraint validation for one step; reports the first invalid control. */
const validateNative = (scope: ParentNode) => {
  for (const c of scope.querySelectorAll<HTMLInputElement>('input, select, textarea')) {
    if (!c.checkValidity()) return c.reportValidity();
  }
  return true;
};

export interface Stepper {
  go(index: number, focus?: boolean): void;
  readonly index: number;
}

export function createStepper(
  form: HTMLFormElement,
  opts: {
    onChange?: (index: number, total: number) => void;
    /** Step validator. Defaults to native constraint validation. */
    validate?: (step: HTMLElement) => boolean;
  } = {},
): Stepper {
  const steps = [...form.querySelectorAll<HTMLElement>('[data-step]')];
  const back = form.querySelector<HTMLButtonElement>('[data-step-back]');
  const submit = form.querySelector<HTMLButtonElement>('[data-step-submit]');
  const validate = opts.validate ?? validateNative;
  let current = 0;

  form.noValidate = true;
  form.dataset.stepped = '';
  form.querySelectorAll<HTMLElement>('[data-step-nav]').forEach((n) => (n.hidden = false));

  function go(i: number, focus = true) {
    current = Math.max(0, Math.min(i, steps.length - 1));
    const last = current === steps.length - 1;
    steps.forEach((s, k) => (s.hidden = k !== current));
    if (back) back.style.visibility = current === 0 ? 'hidden' : '';
    if (submit) submit.textContent = (last ? submit.dataset.doneLabel : submit.dataset.nextLabel) ?? submit.textContent;
    opts.onChange?.(current, steps.length);
    if (focus) steps[current]?.querySelector<HTMLElement>('[data-step-title]')?.focus();
  }

  // Capture phase: runs before the page's own submit handler, so it can swallow mid-flow submits.
  form.addEventListener(
    'submit',
    (e) => {
      const step = steps[current];
      if (step && !validate(step)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
      }
      if (current < steps.length - 1) {
        e.preventDefault();
        e.stopImmediatePropagation();
        go(current + 1);
      }
    },
    { capture: true },
  );
  back?.addEventListener('click', () => go(current - 1));

  go(0, false);
  return {
    go,
    get index() {
      return current;
    },
  };
}
