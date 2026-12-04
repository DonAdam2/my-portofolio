// each mandala has a dark (gold) and a light (sepia) file, css shows the one of the active theme
const ThemedImage = ({ darkSrc, lightSrc, alt = '', className = '', loading }) => (
  <>
    <img
      className={`art-dark ${className}`}
      src={darkSrc}
      alt={alt}
      loading={loading}
      aria-hidden={!alt}
    />
    <img
      className={`art-light ${className}`}
      src={lightSrc}
      alt={alt}
      loading={loading}
      aria-hidden={!alt}
    />
  </>
);

export default ThemedImage;
