import { useCallback, useEffect, useRef, useState } from 'react';

// an empty placeholder lets the container's background show until the image loads
const TRANSPARENT_PIXEL =
  'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

const LazyImage = ({ src, srcSet, sizes, alt, className, loaderIcon, width, height }) => {
  const [imgSrc, setImgSrc] = useState(loaderIcon ? loaderIcon : TRANSPARENT_PIXEL),
    [isInView, setIsInView] = useState(false),
    imageRef = useRef(null);

  const loadImage = useCallback(
    (element) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const { isIntersecting } = entry;
            if (isIntersecting) {
              setImgSrc(src);
              setIsInView(true);
              observer.unobserve(element);
            }
          });
        },
        {
          // start loading before the image scrolls in, so fast scrolling doesn't show empty boxes
          rootMargin: '400px 0px',
          threshold: 0,
        }
      );
      observer.observe(element);
      return observer;
    },
    [src]
  );

  useEffect(() => {
    const observer = loadImage(imageRef.current);
    return () => observer.disconnect();
  }, [loadImage]);

  return (
    <img
      ref={imageRef}
      style={{
        maxWidth: '100%',
      }}
      className={className}
      src={imgSrc}
      {...(isInView && srcSet ? { srcSet, sizes } : {})}
      alt={alt}
      decoding="async"
      {...(width ? { width } : {})}
      {...(height ? { height } : {})}
    />
  );
};

export default LazyImage;
