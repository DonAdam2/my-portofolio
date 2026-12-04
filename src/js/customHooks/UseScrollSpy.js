import { useEffect, useState } from 'react';

// how many pixels of an element's box are inside the viewport
const getVisibleHeight = (top, bottom) =>
  Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));

// returns the id of the section that fills most of the viewport, none while content without a
// link (the hero, education) fills more of it, and the last one at the bottom of the page
const useScrollSpy = (sectionIds) => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let frame = null;

    const updateActiveId = () => {
      const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (isAtBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const sections = sectionIds
          .map((id) => ({ id, rect: document.getElementById(id)?.getBoundingClientRect() }))
          .filter(({ rect }) => rect),
        sectionVisibleHeights = sections.map(({ rect }) => getVisibleHeight(rect.top, rect.bottom)),
        otherVisibleHeight =
          window.innerHeight - sectionVisibleHeights.reduce((sum, height) => sum + height, 0);

      const { id: mostVisibleId, visibleHeight } = sections.reduce(
        (best, { id }, index) =>
          sectionVisibleHeights[index] > best.visibleHeight
            ? { id, visibleHeight: sectionVisibleHeights[index] }
            : best,
        { id: null, visibleHeight: 0 }
      );

      setActiveId(visibleHeight > otherVisibleHeight ? mostVisibleId : null);
    };

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveId);
    };

    updateActiveId();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, [sectionIds]);

  return activeId;
};

export default useScrollSpy;
