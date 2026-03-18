"use client"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';

type Direction = 'left' | 'right';
type ScrollMode = 'container' | 'item';

interface UseHorizontalScrollOptions {
  mode?: ScrollMode;         // 'container' (default) or 'item'
  itemWidth?: number;        // required if mode === 'item'
}

export const useHorizontalScroll = ({
  mode = 'container',
  itemWidth,
}: UseHorizontalScrollOptions = {}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollButtons = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.offsetWidth < el.scrollWidth - 1);
  }, []);

  const scroll = useCallback(
    (direction: Direction) => {
      const el = containerRef.current;
      if (!el) return;

      let distance = 0;
      if (mode === 'container') {
        distance = el.offsetWidth;
      } else if (mode === 'item' && itemWidth) {
        distance = itemWidth;
      }

      el.scrollBy({
        left: direction === 'right' ? distance : -distance,
        behavior: 'smooth',
      });
    },
    [mode, itemWidth]
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    updateScrollButtons();
    const handleScroll = () => updateScrollButtons();
    el.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', updateScrollButtons);

    return () => {
      el.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateScrollButtons);
    };
  }, [updateScrollButtons]);

  return { containerRef, scroll, canScrollLeft, canScrollRight };
};
