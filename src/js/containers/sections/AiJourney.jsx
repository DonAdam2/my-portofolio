//images
import darkMandala from '@/public/assets/images/mandala/skills/darkSkillsLaptop.svg';
import lightMandala from '@/public/assets/images/mandala/skills/lightSkillsLaptop.svg';
//constants
import { agentsWorkflow, journeyTracks, milestones } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import ThemedImage from '@/js/components/ThemedImage';
import Chips from '@/js/components/Chips';
import Icon from '@/js/components/Icon';

const AiJourney = () => (
  <section className="block" id="ai">
    <div className="wrap">
      <SectionHeading
        eyebrow="Frontend → AI"
        title="From interfaces to intelligent systems"
        description="I already bring AI into production products. The MSc at Bath gives me the depth to build the models and systems behind them, not just the screens in front."
      />
      <div className="journey">
        <ThemedImage
          darkSrc={darkMandala}
          lightSrc={lightMandala}
          className="journey-art"
          loading="lazy"
        />
        {journeyTracks.map(({ eyebrow, title, description, icon, isNext, items }) => (
          <Reveal as="article" className={`track ${isNext ? 'next' : ''}`} key={title}>
            <span className="eyebrow">{eyebrow}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <ul>
              {items.map((item) => (
                <li key={item}>
                  <Icon name={icon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
        <Reveal as="article" className="agents">
          <div className="agents-icon" aria-hidden="true">
            <Icon name="brain" />
          </div>
          <div>
            <span className="eyebrow">How I work</span>
            <h3>{agentsWorkflow.title}</h3>
            <p>{agentsWorkflow.description}</p>
          </div>
          <Chips items={agentsWorkflow.chips} className="agents-chips" />
        </Reveal>
        <div className="milestones">
          {milestones.map(({ time, title, description }) => (
            <Reveal className="milestone" key={title}>
              <time>{time}</time>
              <h4>{title}</h4>
              <p>{description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default AiJourney;
