//constants
import { articles, repositories } from '@/js/constants/constants';
//components
import SectionHeading from '@/js/components/SectionHeading';
import Reveal from '@/js/components/shared/Reveal';
import Icon from '@/js/components/Icon';

const Writing = () => (
  <section className="block" id="writing">
    <div className="wrap">
      <SectionHeading
        eyebrow="Writing & open source"
        title="Notes from the work"
        description="Articles I've written on Medium, each with the open-source code or a live demo behind it."
      />
      <div className="posts">
        {articles.map(({ date, title, description, links }) => (
          <Reveal as="article" className="post" key={title}>
            <time>{date}</time>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="post-links">
              {links.map(({ label, href }, index) => (
                <a
                  key={href}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={index === 0 ? 'post-main-link' : undefined}
                >
                  {label} <Icon name="external" />
                  <span className="visually-hidden"> (opens in new tab)</span>
                </a>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="repos">
        <span>More on GitHub:</span>
        {repositories.map(({ name, stars, href }) => (
          <a
            key={name}
            className="chip"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name}, ${stars} stars on GitHub (opens in new tab)`}
          >
            {name} <Icon name="star" />
            {stars}
          </a>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Writing;
