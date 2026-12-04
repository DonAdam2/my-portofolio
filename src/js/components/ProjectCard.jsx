//components
import Reveal from '@/js/components/shared/Reveal';
import LazyImage from '@/js/components/shared/LazyImage';
import Chips from '@/js/components/Chips';

const ProjectCard = ({
  project: { company, title, description, image, imageAlt, isLogo, chips },
  isHidden,
  isRowEnd,
}) => (
  <Reveal as="article" className={`card ${isRowEnd ? 'row-end' : ''}`} hidden={isHidden}>
    <div className={`shot ${isLogo ? 'shot-logo' : ''}`}>
      <LazyImage src={image} alt={imageAlt} />
    </div>
    <div className="body">
      <span className="company">{company}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <Chips items={chips} />
    </div>
  </Reveal>
);

export default ProjectCard;
