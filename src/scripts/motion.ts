/* Scroll motion: reveals and number counters. Styles live in styles/motion.css.
   Nothing is hidden until this file runs, so the page stays readable without it. */

const SETTLE = 140; // ms a number must stay in view, so a fast scroll past does not use up its count
const FONT_WAIT = 1200; // ms at most; a late web font would otherwise resize the digits mid-count
const STAGGER = 110; // ms between neighbouring counters
const easeOut = (t: number) => 1 - (1 - t) ** 3;

/* Each element appears once, together with anything above it that a fast scroll skipped. */
function startReveals() {
  const pending = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  const show = (element: HTMLElement, order = 0) => {
    element.style.setProperty('--order', String(order));
    element.classList.add('is-in');
  };

  // Whatever is already on screen stays as it is rather than blinking out and in.
  for (const element of pending) {
    if (element.getBoundingClientRect().top < innerHeight) show(element);
  }
  document.documentElement.classList.add('motion');

  let next = 0;
  const observer = new IntersectionObserver(
    (entries) => {
      const arriving = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as HTMLElement)
        .sort((a, b) => pending.indexOf(a) - pending.indexOf(b));

      // Only elements arriving together are staggered.
      arriving.forEach((element, order) => {
        observer.unobserve(element);
        if (!element.classList.contains('is-in')) show(element, order);
      });
      const last = arriving.at(-1);
      if (last) {
        for (const end = pending.indexOf(last); next < end; next++) {
          if (!pending[next].classList.contains('is-in')) show(pending[next]);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  pending.forEach((element) => observer.observe(element));
}

/* While counting, each digit sits in the exact place of the final digit it becomes.
   Places are stored in em, so nothing moves when the count ends or the window is resized. */
function createCounter(element: HTMLElement) {
  const final = element.querySelector<HTMLElement>('.count-final')!;
  const text = final.textContent!.trim();
  const live = document.createElement('span');
  live.className = 'count-live';
  live.setAttribute('aria-hidden', 'true');
  const digits = Array.from(text, () => live.appendChild(document.createElement('span')));

  const place = () => {
    const em = parseFloat(getComputedStyle(final).fontSize);
    const origin = element.getBoundingClientRect().left;
    const range = document.createRange();
    digits.forEach((digit, i) => {
      range.setStart(final.firstChild!, i);
      range.setEnd(final.firstChild!, i + 1);
      const box = range.getBoundingClientRect();
      digit.style.left = `${(box.left + box.width / 2 - origin) / em}em`;
    });
  };
  const write = (value: number) => {
    const padded = String(value).padStart(text.length);
    digits.forEach((digit, i) => {
      if (digit.textContent !== padded[i]) digit.textContent = padded[i];
    });
  };

  place();
  write(0);
  element.append(live);

  return () => {
    place(); // again, now that the web font is in
    const duration = Number(element.dataset.count);
    const began = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(Math.max((now - began) / duration, 0), 1);
      write(Math.round(easeOut(progress) * Number(text)));
      if (progress < 1) requestAnimationFrame(tick);
      else live.remove(); // back to the real text
    };
    requestAnimationFrame(tick);
  };
}

function startCounters() {
  const waiting = new Map<Element, { play: () => void; timer?: number }>();
  const fontReady = Promise.race([document.fonts.ready, new Promise((done) => setTimeout(done, FONT_WAIT))]);
  const observer = new IntersectionObserver(
    (entries) => {
      let order = 0;
      for (const { target, isIntersecting } of entries) {
        const counter = waiting.get(target);
        if (!counter) continue;
        clearTimeout(counter.timer);
        if (!isIntersecting) continue;
        counter.timer = window.setTimeout(() => {
          observer.unobserve(target);
          waiting.delete(target);
          void fontReady.then(counter.play);
        }, SETTLE + STAGGER * order++);
      }
    },
    { threshold: 0.4 },
  );
  for (const element of document.querySelectorAll<HTMLElement>('[data-count]')) {
    waiting.set(element, { play: createCounter(element) });
    observer.observe(element);
  }
}

export function startMotion() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  startCounters();
  startReveals();
}
