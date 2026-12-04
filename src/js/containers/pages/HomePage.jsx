import { useEffect } from 'react';
//constants
import { focusSection, scrollToSection } from '@/js/constants/helpers';
//custom hooks
import usePauseOffscreenAnimations from '@/js/customHooks/UsePauseOffscreenAnimations';
//components
import Header from '@/js/containers/Header';
import Footer from '@/js/components/Footer';
import Hero from '@/js/containers/sections/Hero';
import Stats from '@/js/containers/sections/Stats';
import AiJourney from '@/js/containers/sections/AiJourney';
import Work from '@/js/containers/sections/Work';
import Writing from '@/js/containers/sections/Writing';
import Experience from '@/js/containers/sections/Experience';
import Skills from '@/js/containers/sections/Skills';
import Education from '@/js/containers/sections/Education';
import About from '@/js/containers/sections/About';
import Contact from '@/js/containers/sections/Contact';

// sectionId lets the old page urls (/about, /skills, /projects) open on their section,
// a shared #section link scrolls to its section once the page has rendered
const HomePage = ({ sectionId }) => {
  usePauseOffscreenAnimations('.hero-art img, .journey-art, .contact-art');

  useEffect(() => {
    const hashId = decodeURIComponent(window.location.hash.slice(1));

    if (sectionId) scrollToSection(sectionId, false);
    else if (hashId) scrollToSection(hashId);
  }, [sectionId]);

  useEffect(() => {
    const scrollToHistoryEntry = () => {
      const hashId = decodeURIComponent(window.location.hash.slice(1));

      if (hashId) {
        scrollToSection(hashId);
        focusSection(hashId);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        focusSection('main');
      }
    };

    window.addEventListener('popstate', scrollToHistoryEntry);

    return () => window.removeEventListener('popstate', scrollToHistoryEntry);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Stats />
        <AiJourney />
        <Work />
        <Writing />
        <Experience />
        <Skills />
        <Education />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default HomePage;
