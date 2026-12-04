//images
import darkMandala from '@/public/assets/images/mandala/about/darkAbout.webp';
import lightMandala from '@/public/assets/images/mandala/about/lightAbout.webp';
//constants
import { CAREER_START_DATE, languages } from '@/js/constants/constants';
import { getYears } from '@/js/constants/helpers';
//components
import Reveal from '@/js/components/shared/Reveal';
import ThemedImage from '@/js/components/ThemedImage';
import Chips from '@/js/components/Chips';

const About = () => (
  <section className="block" id="about">
    <div className="wrap about">
      <Reveal className="about-art">
        <ThemedImage
          darkSrc={darkMandala}
          lightSrc={lightMandala}
          alt="Adam Morsi inside a mandala"
          loading="lazy"
        />
      </Reveal>
      <Reveal>
        <span className="eyebrow">About me</span>
        <h2 className="display">Engineer, team&nbsp;lead, student of AI</h2>
        <p>
          I&apos;m a frontend engineer based in <strong>Nicosia, Cyprus</strong>. For more than{' '}
          {getYears(CAREER_START_DATE)} years I&apos;ve built web and mobile products at companies
          like <strong>Amdocs</strong>, <strong>MindGeek</strong>, <strong>Floward</strong>,{' '}
          <strong>Kafeel</strong>, <strong>Tamm</strong> and <strong>Signit</strong>.
        </p>
        <p>
          I care about clean architecture, accessible and multilingual interfaces, and teams that
          ship with confidence. Bringing LLMs into Signit showed me where I want to go next, so
          I&apos;m studying for an{' '}
          <strong>MSc in Artificial Intelligence at the University of Bath</strong>.
        </p>
        <Chips items={languages} className="languages" />
      </Reveal>
    </div>
  </section>
);

export default About;
