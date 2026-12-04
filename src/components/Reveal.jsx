import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Fades its children in when they scroll into view (skipped for reduced motion).
 * `still` renders a plain element, e.g. when another animation (a view transition) already handles entry.
 */
const Reveal = ({ as = 'div', className = '', children, delay = 0, still = false, ...rest }) => {
  const reduceMotion = useReducedMotion();
  const MotionTag = motion[as] ?? motion.div;

  if (reduceMotion || still) {
    const Tag = as;
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <MotionTag
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
      className={className}
      {...rest}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
