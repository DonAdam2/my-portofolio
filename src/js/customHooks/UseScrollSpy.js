import { useEffect, useState } from 'react';

// returns the id of the last section whose top passed the middle of the viewport (none above
// the first section, so nothing is active on the hero) and the last one at the bottom of the page
const useScrollSpy = (sectionIds) => {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let frame = null;

    const updateActiveId = () => {
      const middle = window.innerHeight / 2,
        isAtBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (isAtBottom) {
        setActiveId(sectionIds[sectionIds.length - 1]);
        return;
      }

      const passedIds = sectionIds.filter(
        (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= middle
      );

      setActiveId(passedIds.length ? passedIds[passedIds.length - 1] : null);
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
