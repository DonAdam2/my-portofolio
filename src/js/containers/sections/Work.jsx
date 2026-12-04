import { useState } from 'react';
//constants
import { featuredProject, projectFilters, projects } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import LazyImage from '@/js/components/shared/LazyImage';
import ProjectCard from '@/js/components/ProjectCard';
import Chips from '@/js/components/Chips';

const ALL_PROJECTS = 'all';

// the date range ends the featured label and never breaks across lines
const featuredLabelSeparatorIndex = featuredProject.eyebrow.lastIndexOf('· ') + 2,
  featuredLabel = featuredProject.eyebrow.slice(0, featuredLabelSeparatorIndex),
  featuredDates = featuredProject.eyebrow.slice(featuredLabelSeparatorIndex);

const getProjectCount = (filterId) =>
  filterId === ALL_PROJECTS
    ? projects.length
    : projects.filter(({ tags }) => tags.includes(filterId)).length;

const Work = () => {
  const [activeFilter, setActiveFilter] = useState(ALL_PROJECTS),
    visibleTitles = projects
      .filter(({ tags }) => activeFilter === ALL_PROJECTS || tags.includes(activeFilter))
      .map(({ title }) => title);

  return (
    <section className="block" id="work">
      <div className="wrap">
        <SectionHeading
          eyebrow="Selected work"
          title="Products I've helped build"
          description="From legal tech and print-on-demand commerce to warehouse operations, trading and real-time streaming."
        />
        <Reveal as="article" className="featured">
          <div className="shot">
            <LazyImage src={featuredProject.image} alt={featuredProject.imageAlt} />
          </div>
          <div>
            <span className="eyebrow">
              {featuredLabel}
              <span className="no-wrap-text">{featuredDates}</span>
            </span>
            <h3>{featuredProject.title}</h3>
            <div className="meta">{featuredProject.meta}</div>
            <ul>
              {featuredProject.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <Chips items={featuredProject.chips} />
          </div>
        </Reveal>
        <Reveal className="filters" role="group" aria-label="Filter projects">
          {projectFilters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="filter"
              aria-pressed={activeFilter === id}
              onClick={() => setActiveFilter(id)}
            >
              {label} <span className="filter-count">{getProjectCount(id)}</span>
            </button>
          ))}
        </Reveal>
        <p className="visually-hidden" role="status" aria-live="polite">
          {`Showing ${visibleTitles.length} projects`}
        </p>
        <div className="grid-work">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              project={project}
              isHidden={!visibleTitles.includes(project.title)}
              isRowEnd={visibleTitles.length % 3 === 1 && project.title === visibleTitles.at(-1)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
