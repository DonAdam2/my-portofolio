//constants
import { jobs } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import Icon from '@/js/components/Icon';

const Experience = () => (
  <section className="block" id="experience">
    <div className="wrap experience-frame">
      {['left', 'right'].map((side) => (
        <div className={`frame-ornament ${side}`} aria-hidden="true" key={side}>
          <span className="corner top" />
          <span className="corner bottom" />
        </div>
      ))}
      <SectionHeading
        eyebrow="Experience"
        title="Where I've worked"
        description="Global companies and fast-growing startups, remote and on-site. Select a role for details."
      />
      <div className="timeline">
        {jobs.map(({ title, where, time, isCurrent, items }) => (
          <Reveal className={`job ${isCurrent ? 'current' : ''}`} key={`${where}${time}`}>
            <details open={isCurrent}>
              <summary className="job-head">
                <div>
                  <h3>
                    {title}{' '}
                    <span className="more-wrap" aria-hidden="true">
                      <span className="more">
                        <Icon name="chevron" />
                      </span>
                      <span className="more-hint">
                        <span className="when-closed">Show details</span>
                        <span className="when-open">Hide details</span>
                      </span>
                    </span>
                  </h3>
                  <div className="where">{where}</div>
                </div>
                <time>{time}</time>
              </summary>
              <ul>
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Experience;
