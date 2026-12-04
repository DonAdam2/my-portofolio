import { useEffect, useState } from 'react';

const useMediaQuery = (query) => {
  const [isMatching, setIsMatching] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches
  );

  useEffect(() => {
    const mediaQueryList = window.matchMedia(query),
      handleChange = (e) => setIsMatching(e.matches);

    setIsMatching(mediaQueryList.matches);
    mediaQueryList.addEventListener('change', handleChange);

    return () => mediaQueryList.removeEventListener('change', handleChange);
  }, [query]);

  return isMatching;
};

export default useMediaQuery;
