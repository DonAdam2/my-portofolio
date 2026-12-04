//components
import Reveal from '@/js/components/shared/Reveal';
import LazyImage from '@/js/components/shared/LazyImage';
import Chips from '@/js/components/Chips';

// rendered width of a card's screenshot: full width on the smallest phones, a thumbnail on
// other phones, a grid column from tablets up
const THUMBNAIL_SIZES = '(max-width: 360px) 290px, (max-width: 600px) 96px, 360px';

const ProjectCard = ({
  project: { company, title, description, image, imageSmall, imageAlt, isLogo, chips },
  isHidden,
  isRowEnd,
}) => (
  <Reveal as="article" className={`card ${isRowEnd ? 'row-end' : ''}`} hidden={isHidden}>
    <div className={`shot ${isLogo ? 'shot-logo' : ''}`}>
      <LazyImage
        src={image}
        srcSet={`${imageSmall} 360w, ${image} 720w`}
        sizes={THUMBNAIL_SIZES}
        alt={imageAlt}
      />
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
