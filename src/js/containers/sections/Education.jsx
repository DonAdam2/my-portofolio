//constants
import { education } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';

const Education = () => (
  <section className="block" id="education">
    <div className="wrap">
      <SectionHeading eyebrow="Education" title="Learning never stopped" />
      <div className="education">
        {education.map(({ time, title, school, description, gpa, isCurrent }) => (
          <Reveal className={`education-card ${isCurrent ? 'current' : ''}`} key={title}>
            <time>{time}</time>
            <h3>{title}</h3>
            <div className="school">{school}</div>
            <p>{description}</p>
            {gpa && <span className="gpa">{gpa}</span>}
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Education;
