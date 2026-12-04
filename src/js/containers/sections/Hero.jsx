//images
import darkMandala from '@/public/assets/images/mandala/home/darkHome.webp';
import lightMandala from '@/public/assets/images/mandala/home/lightHome.webp';
//constants
import { CAREER_START_DATE, CV_URL } from '@/js/constants/constants';
import { getYears } from '@/js/constants/helpers';
//components
import Reveal from '@/js/components/shared/Reveal';
import Typewriter from '@/js/components/Typewriter';
import SocialLinks from '@/js/components/SocialLinks';
import SectionLink from '@/js/components/SectionLink';
import ThemedImage from '@/js/components/ThemedImage';
import Icon from '@/js/components/Icon';
//custom hooks
import useTouchScreenDetect from '@/js/customHooks/UseTouchScreenDetect';
import useMediaQuery from '@/js/customHooks/UseMediaQuery';

const TARGET_ROLE = 'AI Engineer';

const prefersReducedMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const Hero = () => {
  // touch screens can't hover for the icons' tooltips, so they get the labelled links
  const isTouchScreen = useTouchScreenDetect(),
    // wide desktops have room to show what each icon is
    isWideScreen = useMediaQuery('(min-width: 1100px)');

  return (
    <section className="hero" id="home">
      <div className="wrap hero-grid">
        <Reveal>
          <span className="status">
            <span className="dot" />
            MSc Artificial Intelligence · University of Bath · 2026–
          </span>
          <h1 className="display">
            <span className="name">Adam Morsi</span>
          </h1>
          <p className="role">
            Lead Frontend Engineer{' '}
            <span className="role-target">
              <span className="arrow">→</span>{' '}
              <span className="target-role">
                {prefersReducedMotion ? (
                  TARGET_ROLE
                ) : (
                  <>
                    <span className="visually-hidden">{TARGET_ROLE}</span>
                    <span aria-hidden="true">
                      <Typewriter
                        sentences={[TARGET_ROLE]}
                        typingSpeed={110}
                        isInfinite={false}
                        color="var(--gold)"
                      />
                    </span>
                  </>
                )}
              </span>
            </span>
          </p>
          <p className="lead">
            {getYears(CAREER_START_DATE)}+ years building React and Next.js products for global
            companies. Today I lead a team of seven frontend engineers at Signit and ship LLM
            features to real users. Next: engineering AI systems end&nbsp;to&nbsp;end.
          </p>
          <div className="cta">
            <SectionLink sectionId="work" className="btn btn-primary">
              View my work <Icon name="arrow" />
            </SectionLink>
            <a className="btn btn-ghost" href={CV_URL} download>
              Download CV <Icon name="download" />
            </a>
          </div>
          <SocialLinks isLabelled={isTouchScreen || isWideScreen} />
        </Reveal>
        <div className="hero-art" aria-hidden="true">
          <ThemedImage darkSrc={darkMandala} lightSrc={lightMandala} isPriority />
        </div>
      </div>
      <SectionLink sectionId="stats" className="scroll-hint">
        Scroll
      </SectionLink>
    </section>
  );
};

export default Hero;
