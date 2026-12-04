//constants
import { focusSection, scrollToSection } from '@/js/constants/helpers';

const SectionLink = ({ sectionId, onClick, children, ...rest }) => {
  const handleClick = (e) => {
    e.preventDefault();
    onClick?.(e);
    // remember where the visitor was, then add a history entry for the jump, so back returns there
    window.history.replaceState({ scrollY: window.scrollY }, '');
    window.history.pushState(null, '', `#${sectionId}`);
    // wait a frame, so a menu that just closed no longer locks the page scroll
    requestAnimationFrame(() => {
      scrollToSection(sectionId);
      focusSection(sectionId);
    });
  };

  return (
    <a href={`#${sectionId}`} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
};

export default SectionLink;
