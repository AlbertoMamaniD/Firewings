const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export function initReveal(): () => void {
  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
  if (elements.length === 0) {
    return () => {};
  }

  const motionQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  if (motionQuery.matches || typeof IntersectionObserver === 'undefined') {
    for (const el of elements) {
      el.dataset.reveal = 'visible';
    }
    return () => {};
  }

  const foldThreshold = window.innerHeight * 0.92;
  const targetsToObserve: HTMLElement[] = [];

  for (const el of elements) {
    const rect = el.getBoundingClientRect();
    // Never hide above-the-fold content to protect LCP and instant readability
    if (rect.top > foldThreshold) {
      el.dataset.reveal = 'pending';
      targetsToObserve.push(el);
    } else {
      el.dataset.reveal = 'visible';
    }
  }

  if (targetsToObserve.length === 0) {
    return () => {};
  }

  document.documentElement.dataset.revealReady = 'true';

  const revealAll = (): void => {
    for (const el of targetsToObserve) {
      el.dataset.reveal = 'visible';
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          entry.target.dataset.reveal = 'visible';
          observer.unobserve(entry.target);
        }
      }
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -32px 0px',
    },
  );

  for (const el of targetsToObserve) {
    observer.observe(el);
  }

  const onMotionPreferenceChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      observer.disconnect();
      revealAll();
    }
  };

  motionQuery.addEventListener('change', onMotionPreferenceChange);

  return () => {
    observer.disconnect();
    motionQuery.removeEventListener('change', onMotionPreferenceChange);
  };
}
