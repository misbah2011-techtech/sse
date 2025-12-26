
import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { getYoutubeThumbnail } from '../utils';

export const ScrollSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.6]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.4]);
  const borderRadius = useTransform(scrollYProgress, [0, 1], ["0px", "60px"]);

  return (
    <div ref={containerRef} className="relative h-[150vh] bg-white">
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          style={{
            scale,
            opacity,
            borderRadius,
          }}
          className="w-[90%] h-[80vh] overflow-hidden shadow-2xl"
        >
          <img
            src={getYoutubeThumbnail('i8u475P1gw0')}
            alt="Cinematic Experience"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10 hover:bg-black/0 transition-colors duration-500" />
        </motion.div>
      </div>
    </div>
  );
};
