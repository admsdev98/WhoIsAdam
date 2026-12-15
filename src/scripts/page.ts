/** Only what crosses the middle of the screen counts as current. */
const MIDDLE_OF_SCREEN = { rootMargin: '-45% 0px -45% 0px' };

function onReachMiddle(selector: string, callback: (element: HTMLElement) => void) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.isIntersecting && callback(entry.target as HTMLElement));
  }, MIDDLE_OF_SCREEN);
  document.querySelectorAll<HTMLElement>(selector).forEach((element) => observer.observe(element));
}

/** One marker slides between the links instead of jumping. */
export function setupNavigation() {
  const marker = document.querySelector<HTMLElement>('[data-marker]');
  const links = [...document.querySelectorAll<HTMLAnchorElement>('[data-nav] a')];
  let current = links[0];

  const place = () => {
    if (!marker || !current) return;
    marker.style.translate = `${current.offsetLeft}px 0`;
    marker.style.width = `${current.offsetWidth}px`;
  };

  onReachMiddle('main > section', (section) => {
    const link = links.find((item) => item.hash === `#${section.id}`);
    if (!link) return;
    current = link;
    links.forEach((item) => item.removeAttribute('aria-current'));
    link.setAttribute('aria-current', 'true');
    place();
  });
  window.addEventListener('resize', place);
  document.fonts.ready.then(place);
}
