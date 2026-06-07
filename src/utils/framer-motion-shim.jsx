import React from 'react';

// Lightweight proxy to intercept all motion elements (motion.div, motion.h1, etc.)
// and render regular HTML tags, stripping out the framer-motion specific properties.
export const motion = new Proxy(
  {},
  {
    get(target, prop) {
      return React.forwardRef(({
        children,
        initial,
        animate,
        exit,
        transition,
        whileHover,
        whileTap,
        layout,
        viewport,
        variants,
        custom,
        ...props
      }, ref) => {
        const Tag = prop;
        return <Tag ref={ref} {...props}>{children}</Tag>;
      });
    },
  }
);

export const AnimatePresence = ({ children }) => {
  return <>{children}</>;
};

export const useScroll = () => {
  return { scrollY: 0, scrollYProgress: 0 };
};

export const useTransform = (value, input, output) => {
  return output ? output[0] : 0;
};
