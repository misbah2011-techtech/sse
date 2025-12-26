
import React from 'react';
import { motion } from 'framer-motion';

export const ValueProps: React.FC = () => {
  const props = [
    {
      title: "New Releases Weekly",
      description: "Hundreds of exclusive shows and movies, with new releases weekly.",
    },
    {
      title: "Commercial-Free",
      description: "Thrilling dramas, epic sci-fi, and feel-good comedies — no ads.",
    },
    {
      title: "Everywhere You Watch",
      description: "Stream on Apple and Android devices, smart TVs, and sticks.",
    },
  ];

  return (
    <section className="py-32 grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
      {props.map((prop, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: idx * 0.2 }}
          className="text-center md:text-left space-y-4"
        >
          <h3 className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-semibold">{prop.title}</h3>
          <p className="text-xl md:text-2xl font-serif leading-relaxed text-gray-800">{prop.description}</p>
        </motion.div>
      ))}
    </section>
  );
};
