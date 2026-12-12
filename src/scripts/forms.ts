// Client-side validation + submit for [data-form]. Endpoints come from src/config/site.ts (forms).
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorFor(input: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement): string {
  const v = input.value.trim();
  const label = input.labels?.[0]?.textContent?.trim() || 'This field';
  if (input.required && !v) return `${label} is required.`;
  if (input.type === 'email' && v && !EMAIL.test(v)) return 'Enter an email address like name@example.org.';
  if (input instanceof HTMLInputElement && input.type === 'checkbox' && input.required && !input.checked) return 'Please tick this box to continue.';
  return '';
}

function showError(input: HTMLElement & { id: string }, msg: string) {
  const id = `${input.id}-error`;
  let el = document.getElementById(id);
  if (msg) {
    if (!el) {
      el = document.createElement('p');
      el.id = id; el.className = 'field-error';
      input.closest('.field')?.appendChild(el);
    }
    el.textContent = msg;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', id);
  } else {
    el?.remove();
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  }
}

document.querySelectorAll<HTMLFormElement>('[data-form]').forEach((form) => {
  const status = form.querySelector<HTMLElement>('[data-status]');
  const fields = () => [...form.querySelectorAll<HTMLInputElement>('input, textarea, select')].filter((f) => f.type !== 'hidden');
  const say = (msg: string, state: 'ok' | 'info') => {
    if (!status) return;
    status.hidden = false; status.dataset.state = state; status.textContent = msg;
  };

  fields().forEach((f) => f.addEventListener('blur', () => { if (f.getAttribute('aria-invalid')) showError(f, errorFor(f)); }));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let first: HTMLElement | null = null;
    for (const f of fields()) {
      const msg = errorFor(f);
      showError(f, msg);
      if (msg && !first) first = f;
    }
    if (first) { first.focus(); return; }

    const endpoint = form.dataset.endpoint;
    if (!endpoint) {
      say('Thank you. This form is not connected yet, so nothing has been sent. Please check back soon.', 'info');
      return;
    }
    const btn = form.querySelector<HTMLButtonElement>('[type="submit"]');
    btn?.setAttribute('disabled', '');
    try {
      const res = await fetch(endpoint, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      say(form.dataset.success || 'Thank you. We have received your message.', 'ok');
    } catch {
      say('Sorry, that did not go through. Please try again in a moment.', 'info');
    } finally {
      btn?.removeAttribute('disabled');
    }
  });
});
