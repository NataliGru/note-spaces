import { useEffect, useRef, useState } from 'react';

export const useLineClampDetection = () => {
  const [isTitleLineClamped, setIsTitleLineClamped] = useState(false);

  const titleRef = useRef<HTMLParagraphElement>(null);

  /**
   * Checks whether the content is overflowing (i.e. truncated)
   * scrollHeight > clientHeight means the content does not fully fit
   * requestAnimationFrame ensures we measure after layout is calculated
   */
  const checkClamping = () => {
    requestAnimationFrame(() => {
      const el = titleRef.current;
      if (!el) return;

      const isClamped =
        el.scrollHeight > el.clientHeight || el.scrollWidth > el.clientWidth;

      setIsTitleLineClamped((prev) => (prev === isClamped ? prev : isClamped));
    });
  };

  useEffect(() => {
    checkClamping();

    window.addEventListener('resize', checkClamping);

    return () => window.removeEventListener('resize', checkClamping);
  }, []);

  return {
    titleRef,
    isTitleLineClamped,
  };
};
