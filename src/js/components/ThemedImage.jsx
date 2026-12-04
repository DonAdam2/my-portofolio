const getActiveTheme = () =>
  typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light'
    ? 'light'
    : 'dark';

// each mandala has a dark (gold) and a light (sepia) file, css shows the one of the active theme;
// the hidden one is lazy, so the browser only downloads it once the theme switches
const ThemedImage = ({ darkSrc, lightSrc, alt = '', className = '', loading, isPriority }) => {
  const activeTheme = getActiveTheme(),
    getImageProps = (theme) =>
      theme === activeTheme
        ? { loading, fetchPriority: isPriority ? 'high' : undefined }
        : { loading: 'lazy' };

  // offline, only the first theme's files are cached: a switched theme shows those instead of a broken image
  const showOtherThemeOnError = (fallbackSrc) => (e) => {
    if (e.currentTarget.getAttribute('src') !== fallbackSrc) e.currentTarget.src = fallbackSrc;
  };

  return (
    <>
      <img
        className={`art-dark ${className}`}
        src={darkSrc}
        alt={alt}
        aria-hidden={!alt}
        decoding="async"
        onError={showOtherThemeOnError(lightSrc)}
        {...getImageProps('dark')}
      />
      <img
        className={`art-light ${className}`}
        src={lightSrc}
        alt={alt}
        aria-hidden={!alt}
        decoding="async"
        onError={showOtherThemeOnError(darkSrc)}
        {...getImageProps('light')}
      />
    </>
  );
};

export default ThemedImage;
