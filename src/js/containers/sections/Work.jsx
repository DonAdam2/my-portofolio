import { useEffect, useRef, useState } from 'react';
//constants
import { featuredProject, projectFilters, projects } from '@/js/constants/constants';
import { scrollToSection } from '@/js/constants/helpers';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import LazyImage from '@/js/components/shared/LazyImage';
import ProjectCard from '@/js/components/ProjectCard';
import Chips from '@/js/components/Chips';

const ALL_PROJECTS = 'all',
  // the chosen filter is kept in the address (?work=realtime), so a refresh or a shared link keeps it
  FILTER_PARAM = 'work',
  // rendered width of the featured screenshot: the card's width below desktop, its image column above
  FEATURED_IMAGE_SIZES = '(max-width: 960px) calc(100vw - 108px), 500px';

// the date range ends the featured label and never breaks across lines
const featuredLabelSeparatorIndex = featuredProject.eyebrow.lastIndexOf('· ') + 2,
  featuredLabel = featuredProject.eyebrow.slice(0, featuredLabelSeparatorIndex),
  featuredDates = featuredProject.eyebrow.slice(featuredLabelSeparatorIndex);

const getProjectCount = (filterId) =>
  filterId === ALL_PROJECTS
    ? projects.length
    : projects.filter(({ tags }) => tags.includes(filterId)).length;

const getFilterFromUrl = () => {
  const filterId = new URLSearchParams(window.location.search).get(FILTER_PARAM);

  return projectFilters.some(({ id }) => id === filterId) ? filterId : ALL_PROJECTS;
};

const saveFilterInUrl = (filterId) => {
  const url = new URL(window.location.href);

  if (filterId === ALL_PROJECTS) url.searchParams.delete(FILTER_PARAM);
  else url.searchParams.set(FILTER_PARAM, filterId);

  window.history.replaceState(window.history.state, '', url);
};

const Work = () => {
  const [activeFilter, setActiveFilter] = useState(getFilterFromUrl),
    visibleTitles = projects
      .filter(({ tags }) => activeFilter === ALL_PROJECTS || tags.includes(activeFilter))
      .map(({ title }) => title),
    activeFilterLabel = projectFilters.find(({ id }) => id === activeFilter).label.toLowerCase(),
    projectBrowserRef = useRef(null),
    isFirstRenderRef = useRef(true);

  // after a filter change, bring the results into view when they start below the screen
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    saveFilterInUrl(activeFilter);

    const grid = projectBrowserRef.current?.querySelector('.grid-work');
    if (grid && grid.getBoundingClientRect().top > window.innerHeight * 0.6) {
      scrollToSection('project-list');
    }
  }, [activeFilter]);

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
            <LazyImage
              src={featuredProject.image}
              srcSet={`${featuredProject.imageSmall} 360w, ${featuredProject.imageMedium} 720w, ${featuredProject.image} 1100w`}
              sizes={FEATURED_IMAGE_SIZES}
              alt={featuredProject.imageAlt}
            />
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
        <div className="project-browser" id="project-list" ref={projectBrowserRef}>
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
            {activeFilter === ALL_PROJECTS
              ? `Showing all ${visibleTitles.length} projects`
              : `Showing ${visibleTitles.length} ${activeFilterLabel} projects`}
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
      </div>
    </section>
  );
};

export default Work;
