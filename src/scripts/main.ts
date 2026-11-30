// Progressive enhancements. Every page works without JavaScript;
// these add menus, animations, sliders, tabs and the lightbox.

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Sticky header shadow + back-to-top ---------- */
const header = document.querySelector<HTMLElement>('[data-header]');
const toTop = document.querySelector<HTMLElement>('[data-to-top]');
const onScroll = () => {
  const y = window.scrollY;
  header?.classList.toggle('is-scrolled', y > 8);
  toTop?.classList.toggle('is-visible', y > 900);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* ---------- Desktop dropdown menus (disclosure pattern) ---------- */
const menus = [...document.querySelectorAll<HTMLElement>('[data-menu]')];
const closeMenus = (except?: HTMLElement) => {
  for (const m of menus) {
    if (m === except) continue;
    m.classList.remove('is-open');
    m.querySelector('button')?.setAttribute('aria-expanded', 'false');
  }
};
for (const item of menus) {
  const trigger = item.querySelector('button')!;
  trigger.addEventListener('click', () => {
    const open = !item.classList.contains('is-open');
    closeMenus(item);
    item.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  });
  item.addEventListener('mouseleave', () => {
    if (window.matchMedia('(hover: hover)').matches) closeMenus();
  });
  item.addEventListener('focusout', (e) => {
    if (!item.contains(e.relatedTarget as Node)) {
      item.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    }
  });
}
document.addEventListener('click', (e) => {
  if (!(e.target as Element).closest('[data-menu]')) closeMenus();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const open = menus.find((m) => m.classList.contains('is-open'));
  if (open) {
    closeMenus();
    open.querySelector('button')?.focus();
  }
});

/* ---------- Mobile navigation (native <dialog>) ---------- */
const mobileNav = document.querySelector<HTMLDialogElement>('[data-mobile-nav]');
const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
openBtn?.addEventListener('click', () => {
  mobileNav?.showModal();
  openBtn.setAttribute('aria-expanded', 'true');
});
mobileNav?.querySelector('[data-menu-close]')?.addEventListener('click', () => mobileNav.close());
mobileNav?.addEventListener('close', () => openBtn?.setAttribute('aria-expanded', 'false'));
mobileNav?.addEventListener('click', (e) => {
  // Click on the backdrop closes the drawer; in-page links close it too.
  if (e.target === mobileNav || (e.target as Element).closest('a')) mobileNav.close();
});

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Animated counters ---------- */
const counters = document.querySelectorAll<HTMLElement>('[data-count]');
const formatter = new Intl.NumberFormat('en');
const runCounter = (el: HTMLElement) => {
  const target = Number(el.dataset.count);
  const suffix = el.dataset.suffix ?? '';
  if (reduceMotion) {
    el.textContent = formatter.format(target) + suffix;
    return;
  }
  const duration = 1600;
  const start = performance.now();
  const tick = (now: number) => {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = formatter.format(Math.round(target * eased)) + suffix;
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if (counters.length && 'IntersectionObserver' in window) {
  const cio = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          runCounter(entry.target as HTMLElement);
          cio.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  counters.forEach((el) => cio.observe(el));
}

/* ---------- Carousels (scroll-snap + buttons + dots) ---------- */
for (const root of document.querySelectorAll<HTMLElement>('[data-carousel]')) {
  const track = root.querySelector<HTMLElement>('[data-carousel-track]')!;
  const slides = [...track.children] as HTMLElement[];
  const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
  const dotsWrap = root.querySelector<HTMLElement>('[data-carousel-dots]');
  let dots: HTMLButtonElement[] = [];

  const step = () => slides[0].getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || '0');
  // Last index that can be scrolled to (e.g. 6 slides with 3 visible -> 3).
  const maxIndex = () => Math.max(0, Math.round((track.scrollWidth - track.clientWidth) / step()));
  const current = () => Math.min(maxIndex(), Math.round(track.scrollLeft / step()));
  const goTo = (i: number) => {
    const max = maxIndex();
    const index = i < 0 ? max : i > max ? 0 : i;
    track.scrollTo({ left: index * step(), behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const buildDots = () => {
    if (!dotsWrap) return;
    const count = maxIndex() + 1;
    if (dots.length === count) return;
    dotsWrap.replaceChildren();
    dots = Array.from({ length: count }, (_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'carousel-dot';
      b.setAttribute('aria-label', `Go to slide ${i + 1}`);
      b.addEventListener('click', () => goTo(i));
      dotsWrap.append(b);
      return b;
    });
    dotsWrap.hidden = count < 2;
  };

  const sync = () => {
    const i = current();
    dots.forEach((d, n) => d.setAttribute('aria-current', String(n === i)));
  };

  prev?.addEventListener('click', () => goTo(current() - 1));
  next?.addEventListener('click', () => goTo(current() + 1));
  track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
  window.addEventListener('resize', () => {
    buildDots();
    sync();
  });
  buildDots();
  sync();

  // Gentle autoplay that pauses on hover, focus or when the tab is hidden.
  if (root.hasAttribute('data-autoplay') && !reduceMotion) {
    let timer: number | undefined;
    const startAuto = () => {
      stopAuto();
      timer = window.setInterval(() => goTo(current() + 1), 7000);
    };
    const stopAuto = () => window.clearInterval(timer);
    root.addEventListener('mouseenter', stopAuto);
    root.addEventListener('mouseleave', startAuto);
    root.addEventListener('focusin', stopAuto);
    root.addEventListener('focusout', startAuto);
    track.addEventListener('pointerdown', stopAuto);
    document.addEventListener('visibilitychange', () => (document.hidden ? stopAuto() : startAuto()));
    startAuto();
  }
}

/* ---------- Tabs (WAI-ARIA tabs pattern) ---------- */
for (const root of document.querySelectorAll<HTMLElement>('[data-tabs]')) {
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
  const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')!)!);
  const select = (i: number, focus = false) => {
    tabs.forEach((t, n) => {
      const on = n === i;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      panels[n].hidden = !on;
    });
    if (focus) tabs[i].focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(i));
    tab.addEventListener('keydown', (e) => {
      const keys: Record<string, number> = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: tabs.length - 1 };
      if (!(e.key in keys)) return;
      e.preventDefault();
      select((keys[e.key] + tabs.length) % tabs.length, true);
    });
  });
  // Allow deep links like /leadership/#ceo to open the matching tab.
  const openFromHash = () => {
    const i = tabs.findIndex((t) => t.dataset.hash && `#${t.dataset.hash}` === location.hash);
    if (i < 0) return;
    select(i);
    panels[i].scrollIntoView({ block: 'start' });
  };
  openFromHash();
  window.addEventListener('hashchange', openFromHash);
}

/* ---------- Filter chips (e.g. gallery years, accolade categories) ---------- */
for (const root of document.querySelectorAll<HTMLElement>('[data-filter]')) {
  const buttons = [...root.querySelectorAll<HTMLButtonElement>('[data-filter-value]')];
  const target = document.getElementById(root.dataset.filter!)!;
  const items = [...target.querySelectorAll<HTMLElement>('[data-filter-item]')];
  const count = document.querySelector<HTMLElement>(`[data-filter-count="${root.dataset.filter}"]`);
  const apply = (value: string) => {
    let shown = 0;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filterValue === value)));
    items.forEach((el) => {
      const match = value === 'all' || el.dataset.filterItem === value;
      el.hidden = !match;
      if (match) shown++;
    });
    if (count) count.textContent = String(shown);
  };
  buttons.forEach((b) => b.addEventListener('click', () => apply(b.dataset.filterValue!)));
  const initial = buttons.find((b) => b.getAttribute('aria-pressed') === 'true');
  if (initial) apply(initial.dataset.filterValue!);
}

/* ---------- Lightbox for image grids ---------- */
const lightbox = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
if (lightbox) {
  const img = lightbox.querySelector('img')!;
  const caption = lightbox.querySelector('figcaption')!;
  let group: HTMLAnchorElement[] = [];
  let index = 0;
  const show = (i: number) => {
    index = (i + group.length) % group.length;
    const link = group[index];
    img.src = link.href;
    img.alt = link.querySelector('img')?.alt ?? '';
    caption.textContent = link.dataset.caption ?? '';
  };
  document.addEventListener('click', (e) => {
    const link = (e.target as Element).closest<HTMLAnchorElement>('a[data-lightbox]');
    if (!link) return;
    e.preventDefault();
    group = [...document.querySelectorAll<HTMLAnchorElement>(`a[data-lightbox="${link.dataset.lightbox}"]`)].filter(
      (a) => !a.closest('[hidden]'),
    );
    show(group.indexOf(link));
    lightbox.showModal();
  });
  lightbox.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(index - 1));
  lightbox.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(index + 1));
  lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === 'ArrowLeft') show(index - 1);
  });
}

/* ---------- Enquiry form: compose an email (no server needed) ---------- */
for (const form of document.querySelectorAll<HTMLFormElement>('[data-mailto-form]')) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const subject = `${data.get('topic') || 'Enquiry'}: ${data.get('name')}`;
    const lines = [
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone') || '-'}`,
      `Topic: ${data.get('topic')}`,
      `Grade of interest: ${data.get('grade') || '-'}`,
      '',
      String(data.get('message') || ''),
    ];
    const href = `mailto:${form.dataset.mailtoForm}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    window.location.href = href;
    form.querySelector<HTMLElement>('[data-form-note]')?.removeAttribute('hidden');
  });
}
