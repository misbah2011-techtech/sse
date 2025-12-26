
import React from 'react';
import { motion } from 'framer-motion';
import { getYoutubeThumbnail } from '../utils';

export const Hero: React.FC = () => {
  const heroImage = getYoutubeThumbnail('i8u475P1gw0');

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src={heroImage}
          alt="SMAK Originals"
          className="w-full h-full object-cover grayscale-[0.2]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-black/20" />
      </motion.div>

      <div className="relative z-10 text-center px-4">
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-white text-[10px] tracking-[0.5em] uppercase mb-4"
        >
          Streaming only on SSE
        </motion.p>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-white text-5xl md:text-8xl font-serif mb-12 tracking-tight"
        >
          All Smak Originals
        </motion.h1>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a
            href="https://sse-stream.netlify.app/"
            className="group relative inline-flex items-center text-white text-sm tracking-[0.2em] uppercase"
          >
            <span className="pb-1 border-b border-white transition-all group-hover:pr-4">Stream Now</span>
            <span className="absolute right-0 opacity-0 group-hover:opacity-100 transition-all">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
