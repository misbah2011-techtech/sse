
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'FILMS', href: 'https://sse-films.netlify.app/' },
    { label: 'TELEVISION', href: 'https://sse-television.netlify.app/' },
    { label: 'LIVE', href: 'https://tv.strimm.com/SMAKSmakEnterp/SMAKSmakEnterprises' },
    { label: 'SCHEDULE', href: 'https://sse-schedule.netlify.app/' },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-white/90 backdrop-blur-md py-4' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="/" className="text-2xl font-bold tracking-tighter">
          SMAK<span className="font-light">Smak</span>
        </a>

        <nav className="hidden md:flex items-center space-x-12">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[11px] tracking-[0.2em] font-medium hover:text-gray-400 transition-colors duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="https://sse-stream.netlify.app/"
          className="bg-black text-white text-[11px] px-6 py-2.5 tracking-widest uppercase hover:bg-gray-800 transition-colors"
        >
          Stream Now
        </a>
      </div>
    </motion.header>
  );
};
