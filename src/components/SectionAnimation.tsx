'use client';

import { motion } from 'motion/react';
import { ReactNode } from 'react';

const SectionAnimation = ({ children }: { children: ReactNode }) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 200 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ type: 'spring' }}
      // onViewportEnter={(entry) => console.log(entry.isIntersecting)}
      className="content-wrapper wrapper"
    >
      {children}
    </motion.section>
  );
};

export default SectionAnimation;
