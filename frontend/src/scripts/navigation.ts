const DESKTOP_MEDIA_QUERY = '(min-width: 64rem)';

export function initNavigation(): () => void {
  const header = document.querySelector<HTMLElement>('.site-header');
  const toggleButton = document.querySelector<HTMLButtonElement>('[data-nav-toggle]');
  const mobilePanel = document.querySelector<HTMLElement>('[data-nav-panel]');

  const onScroll = (): void => {
    if (!header) return;
    header.dataset.scrolled = window.scrollY > 24 ? 'true' : 'false';
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!toggleButton || !mobilePanel) {
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }

  const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);

  const setExpanded = (expanded: boolean, restoreFocus = false): void => {
    toggleButton.setAttribute('aria-expanded', String(expanded));
    mobilePanel.hidden = !expanded;
    if (!expanded && restoreFocus) {
      toggleButton.focus();
    }
  };

  // Progressive enhancement: start collapsed on mobile only when JS is active
  document.documentElement.dataset.js = 'enabled';
  setExpanded(false);

  const onToggleClick = (): void => {
    const isExpanded = toggleButton.getAttribute('aria-expanded') === 'true';
    setExpanded(!isExpanded);
  };

  const onKeyDown = (event: KeyboardEvent): void => {
    if (event.key === 'Escape' && toggleButton.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      setExpanded(false, true);
    }
  };

  const onPanelClick = (event: MouseEvent): void => {
    const target = event.target;
    if (target instanceof HTMLElement && target.closest('a')) {
      setExpanded(false);
    }
  };

  const onDesktopChange = (event: MediaQueryListEvent): void => {
    if (event.matches) {
      setExpanded(false);
    }
  };

  toggleButton.addEventListener('click', onToggleClick);
  document.addEventListener('keydown', onKeyDown);
  mobilePanel.addEventListener('click', onPanelClick);
  desktopQuery.addEventListener('change', onDesktopChange);

  return () => {
    window.removeEventListener('scroll', onScroll);
    toggleButton.removeEventListener('click', onToggleClick);
    document.removeEventListener('keydown', onKeyDown);
    mobilePanel.removeEventListener('click', onPanelClick);
    desktopQuery.removeEventListener('change', onDesktopChange);
  };
}
