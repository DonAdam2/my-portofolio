import dayjs from 'dayjs';

export const getYears = (fromDate) => dayjs().diff(dayjs(fromDate), 'year');

export function createWrapperAndAppendToBody(wrapper, wrapperElementId) {
  const wrapperElement = document.createElement(wrapper);
  wrapperElement.setAttribute('id', wrapperElementId);
  document.body.appendChild(wrapperElement);
  return wrapperElement;
}

// get {top, left} of the required element
export function getElementOffset(el) {
  let _x = 0,
    _y = 0;
  while (el && !isNaN(el.offsetLeft) && !isNaN(el.offsetTop)) {
    _x += el.offsetLeft - el.scrollLeft;
    _y += el.offsetTop - el.scrollTop;
    el = el.offsetParent;
  }
  return { top: _y, left: _x };
}

const regex = /(auto|scroll)/;

const style = (node, prop) => getComputedStyle(node, null).getPropertyValue(prop);

const scroll = (node) =>
  regex.test(style(node, 'overflow') + style(node, 'overflow-y') + style(node, 'overflow-x'));

// get the first scrollable parent
export const getScrollParent = (node) =>
  !node || node === document.body
    ? document.body
    : scroll(node)
      ? node
      : getScrollParent(node.parentNode);

// scroll animation from my ScrollSpy pen (codepen.io/AdamMorsi/pen/vwOGyg): 700ms, quadratic ease out
const SCROLL_DURATION = 700,
  easeOutQuad = (k) => k * (2 - k);

let scrollAnimationFrame = null;

const getScrollTarget = (element) =>
  element.getBoundingClientRect().top +
  window.scrollY -
  parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || 0);

// moves keyboard focus to a section the user navigated to, without scrolling a second time
export const focusSection = (id) => {
  const element = document.getElementById(id);

  if (!element) return;

  if (!element.hasAttribute('tabindex')) element.setAttribute('tabindex', '-1');
  element.focus({ preventScroll: true });
};

export const scrollToSection = (id, isAnimated = true) => {
  const element = document.getElementById(id);

  if (!element) return;

  cancelAnimationFrame(scrollAnimationFrame);

  const startY = window.scrollY,
    // re-measured every frame: lazy images above the section can still load and move it
    getTargetY = () => Math.max(getScrollTarget(element), 0),
    prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!isAnimated || prefersReducedMotion) {
    window.scrollTo({ top: getTargetY(), behavior: 'instant' });
    return;
  }

  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / SCROLL_DURATION, 1);

    window.scrollTo({
      top: startY + (getTargetY() - startY) * easeOutQuad(progress),
      behavior: 'instant',
    });

    if (progress < 1) scrollAnimationFrame = requestAnimationFrame(step);
  };

  scrollAnimationFrame = requestAnimationFrame(step);
};
