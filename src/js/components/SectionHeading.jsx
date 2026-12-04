//components
import Reveal from '@/js/components/shared/Reveal';

const SectionHeading = ({ eyebrow, title, description }) => (
  <Reveal className="section-heading">
    <div>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="display">{title}</h2>
      <div className="ornament" aria-hidden="true">
        ✦
      </div>
    </div>
    {description && <p>{description}</p>}
  </Reveal>
);

export default SectionHeading;
