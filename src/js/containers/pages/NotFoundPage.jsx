import { useEffect } from 'react';
import { Link } from 'react-router-dom';
//images
import darkMandala from '@/public/assets/images/mandala/skills/darkSkillsLaptop.svg';
import lightMandala from '@/public/assets/images/mandala/skills/lightSkillsLaptop.svg';
//constants
import { getHomePageUrl } from '@/js/routing/appUrls';
//components
import ThemedImage from '@/js/components/ThemedImage';
import Icon from '@/js/components/Icon';

const NOT_FOUND_TITLE = 'Page not found · Adam Morsi';

const NotFoundPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = NOT_FOUND_TITLE;

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="not-found">
      <div className="not-found-art" aria-hidden="true">
        <ThemedImage darkSrc={darkMandala} lightSrc={lightMandala} />
      </div>
      <span className="eyebrow">Error 404</span>
      <h1 className="display">Page not found</h1>
      <p>This page doesn&apos;t exist, or it moved when the site became a single page.</p>
      <Link className="btn btn-primary" to={getHomePageUrl()}>
        Back to the home page <Icon name="arrow" />
      </Link>
    </main>
  );
};

export default NotFoundPage;
