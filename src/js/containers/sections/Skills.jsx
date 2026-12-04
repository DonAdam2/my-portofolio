//constants
import { skillGroups } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import Chips from '@/js/components/Chips';
import Icon from '@/js/components/Icon';

const Skills = () => (
  <section className="block" id="skills">
    <div className="wrap">
      <SectionHeading
        eyebrow="Skills"
        title="What I work with"
        description="Deep in the frontend, growing fast in AI."
      />
      <div className="skills">
        {skillGroups.map(({ title, icon, isHighlighted, skills }) => (
          <Reveal className={`skill-group ${isHighlighted ? 'highlighted' : ''}`} key={title}>
            <h3>
              <Icon name={icon} />
              {title}
            </h3>
            <Chips items={skills} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Skills;
