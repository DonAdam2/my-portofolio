import { useEffect } from 'react';

// pauses css animations (the spinning mandalas) while their element is off screen
const usePauseOffscreenAnimations = (selector) => {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;

    const elements = document.querySelectorAll(selector),
      observer = new IntersectionObserver((entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          target.style.animationPlayState = isIntersecting ? 'running' : 'paused';
        })
      );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [selector]);
};

export default usePauseOffscreenAnimations;
