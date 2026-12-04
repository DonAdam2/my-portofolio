import { useEffect, useRef, useState } from 'react';

// becomes true once the element's top scrolls 10% into the viewport, and stays true; a share of the
// element is not used, since a very tall one (an open role at large text) would wait too long
const useInView = ({ rootMargin = '0px 0px -10% 0px' } = {}) => {
  const ref = useRef(null),
    [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || isInView) return;

    if (!('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, [isInView, rootMargin]);

  return [ref, isInView];
};

export default useInView;
