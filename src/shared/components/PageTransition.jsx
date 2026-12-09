import React, { useLayoutEffect } from 'react';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.215, 0.61, 0.355, 1], // Deceleration curve for premium feeling
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.25,
      ease: [0.55, 0.055, 0.675, 0.19], // Acceleration curve for smooth exit
    },
  },
};

const PageTransition = ({ children }) => {
  useLayoutEffect(() => {
    // Force direct immediate jump to the top before the new page renders to avoid layout jumps
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      style={{ width: '100%', position: 'relative' }}
    >
      {children}
    </motion.div>
  );
};

export default PageTransition;
