import { useEffect, useRef, useState } from 'react';
//constants
import { navLinks } from '@/js/constants/constants';
//custom hooks
import useScrollSpy from '@/js/customHooks/UseScrollSpy';
import useScrolled from '@/js/customHooks/UseScrolled';
import useLockScroll from '@/js/customHooks/UseLockScroll';
import useClickAway from '@/js/customHooks/useClickAway';
//components
import ThemeToggle from '@/js/components/ThemeToggle';
import SectionLink from '@/js/components/SectionLink';

const sectionIds = navLinks.map(({ id }) => id);

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false),
    activeId = useScrollSpy(sectionIds),
    isScrolled = useScrolled(),
    wrapperRef = useRef(null),
    menuButtonRef = useRef(null),
    hasMountedRef = useRef(false);

  const closeMenu = () => setIsMenuOpen(false);

  // the address follows the highlighted section (plain / on the hero); replacing the entry
  // keeps back for the jumps, and keeping its state keeps the router's and the saved position.
  // Skipped on the first render, so a shared #section link is still there for the page to open on
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const { pathname, search, hash } = window.location,
      url = `/${search}${activeId ? `#${activeId}` : ''}`;

    if (`${pathname}${search}${hash}` !== url)
      window.history.replaceState(window.history.state, '', url);
  }, [activeId]);

  // lock <html>, the element that scrolls: locking <body> would detach the sticky header
  useLockScroll({ targetElement: document.documentElement, immediate: isMenuOpen });
  useClickAway(wrapperRef, closeMenu);

  useEffect(() => {
    if (!isMenuOpen) return;

    const closeOnEscape = (e) => {
      if (e.key !== 'Escape') return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus({ preventScroll: true });
    };
    document.addEventListener('keydown', closeOnEscape);

    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [isMenuOpen]);

  const renderLinks = () =>
    navLinks.map(({ id, label }, index) => (
      <SectionLink
        key={id}
        sectionId={id}
        style={{ '--index': index }}
        className={activeId === id ? 'active' : ''}
        aria-current={activeId === id ? 'true' : undefined}
        onClick={closeMenu}
      >
        {label}
      </SectionLink>
    ));

  return (
    <div
      className="header-wrapper"
      ref={wrapperRef}
      onBlur={(e) => {
        // tabbing out of the open menu closes it, so focus never lands behind the panel
        if (isMenuOpen && !wrapperRef.current.contains(e.relatedTarget)) closeMenu();
      }}
    >
      <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
        <div className="wrap header-bar">
          <SectionLink
            sectionId="home"
            className="logo"
            aria-label="Adam Morsi, back to top"
            onClick={closeMenu}
          >
            <span className="logo-mark">AM</span>
            <span>Adam Morsi</span>
          </SectionLink>
          <nav className="nav-links" aria-label="Main">
            {renderLinks()}
          </nav>
          <ThemeToggle />
          <button
            type="button"
            ref={menuButtonRef}
            className="icon-button menu-button"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className={`menu-icon ${isMenuOpen ? 'open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>
      <nav
        id="mobile-nav"
        //focusable, so a tap on the panel's padding keeps focus inside the menu
        tabIndex={-1}
        className={`mobile-nav ${isMenuOpen ? 'open' : ''}`}
        aria-label="Main (mobile)"
        inert={!isMenuOpen}
      >
        {renderLinks()}
      </nav>
      <div
        className={`menu-scrim ${isMenuOpen ? 'open' : ''}`}
        aria-hidden="true"
        onClick={() => {
          closeMenu();
          menuButtonRef.current?.focus({ preventScroll: true });
        }}
      />
    </div>
  );
};

export default Header;
