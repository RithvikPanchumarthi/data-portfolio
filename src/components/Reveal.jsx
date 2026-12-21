import React, { useEffect, useRef, useState } from 'react';

/**
 * Fades its children in when they scroll into view (skipped for reduced motion).
 * `still` renders a plain element, e.g. when another animation (a view transition) already handles entry.
 * CSS-only — keeps framer-motion out of the main bundle.
 */
const Reveal = ({ as = 'div', className = '', children, delay = 0, still = false, style, ...rest }) => {
  const Tag = as;
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (still) return undefined;
    const reduce =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setShown(true);
      return undefined;
    }
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '-80px', threshold: 0.08 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [still]);

  const classes = [className, still ? '' : 'reveal', !still && shown ? 'is-shown' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <Tag
      ref={ref}
      className={classes}
      style={still || delay === 0 ? style : { ...style, '--reveal-delay': `${delay}s` }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
