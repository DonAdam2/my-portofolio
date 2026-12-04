import { useEffect, useState } from 'react';

// how many pixels of an element's box are inside the viewport
const getVisibleHeight = (top, bottom) =>
  Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));

// returns the id of the section that fills most of the viewport, none while the content above
// the first section (the hero) fills more of it, and the last one at the bottom of the page;
// a section reaches down to the next one, so a section without a link counts as the one above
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
        introVisibleHeight = sections.length
          ? getVisibleHeight(-Infinity, sections[0].rect.top)
          : 0;

      const { id: mostVisibleId, visibleHeight } = sections.reduce(
        (best, { id, rect }, index) => {
          const sectionVisibleHeight = getVisibleHeight(
            rect.top,
            sections[index + 1]?.rect.top ?? rect.bottom
          );
          return sectionVisibleHeight > best.visibleHeight
            ? { id, visibleHeight: sectionVisibleHeight }
            : best;
        },
        { id: null, visibleHeight: 0 }
      );

      setActiveId(visibleHeight > introVisibleHeight ? mostVisibleId : null);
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
