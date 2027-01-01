const $ = <T extends Element>(selector: string) => document.querySelector<T>(selector);

/* Header: full height at the top, compact once the page moves. */
const header = $<HTMLElement>('[data-header]');
const onScroll = () => header?.toggleAttribute('data-compact', window.scrollY > 40);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* Reveals: each element appears once, together with anything above it that a fast scroll skipped. */
const pending = Array.from(document.querySelectorAll('[data-reveal]'));
const revealThrough = (index: number) => {
  for (const element of pending.slice(0, index + 1)) element.classList.add('is-in');
};
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        revealThrough(pending.indexOf(entry.target));
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  pending.forEach((element) => observer.observe(element));
} else {
  revealThrough(pending.length);
}

/* Writing the same text twice is not announced, so clear it first. */
function announce(target: HTMLElement | null, text: string) {
  if (!target) return;
  target.textContent = '';
  requestAnimationFrame(() => { target.textContent = text; });
}

function markInvalid(input: HTMLInputElement, invalid: boolean) {
  if (invalid) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

/* Tracking demonstration. Replace the body of this handler with the real lookup later. */
const track = $<HTMLFormElement>('[data-track]');
if (track) {
  const input = track.querySelector('input')!;
  const message = $<HTMLElement>('[data-track-message]');
  const ask = $<HTMLElement>('[data-track-ask]');
  const link = ask?.querySelector('a');
  const file = $<HTMLElement>('[data-file]');

  input.addEventListener('focus', () => input.select());
  track.addEventListener('submit', (event) => {
    event.preventDefault();
    const reference = input.value.trim();
    const isSample = reference.toUpperCase() === track.dataset.sample;

    markInvalid(input, !reference);
    announce(message, (!reference ? track.dataset.empty : isSample ? track.dataset.found : track.dataset.unavailable) ?? '');
    if (ask) ask.hidden = !reference || isSample;
    if (link) link.href = `mailto:${link.dataset.email}?subject=${encodeURIComponent(`${link.dataset.subject} ${reference}`)}`;
    file?.toggleAttribute('data-muted', !!reference && !isSample);
    file?.removeAttribute('data-play');

    if (!reference) input.focus();
    if (isSample && file) {
      void file.offsetWidth; // restart the animation
      file.setAttribute('data-play', '');
      input.blur(); // close the phone keyboard so the result is visible
    }
  });
}

/* Newsletter demonstration: checks the address, then says plainly that nothing was sent. */
const newsletter = $<HTMLFormElement>('[data-newsletter]');
if (newsletter) {
  const input = newsletter.querySelector('input')!;
  const message = $<HTMLElement>('[data-newsletter-message]');
  newsletter.addEventListener('submit', (event) => {
    event.preventDefault();
    const empty = !input.value.trim();
    const invalid = empty || !input.validity.valid || !/\.[^.\s]{2,}$/.test(input.value.trim());
    markInvalid(input, invalid);
    announce(message, (empty ? newsletter.dataset.empty : invalid ? newsletter.dataset.invalid : newsletter.dataset.demo) ?? '');
    if (invalid) input.focus();
  });
}

/* Privacy and legal notices */
document.querySelectorAll<HTMLButtonElement>('[data-dialog]').forEach((button) => {
  const dialog = document.getElementById(button.dataset.dialog!) as HTMLDialogElement | null;
  button.addEventListener('click', () => dialog?.showModal());
  dialog?.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});
