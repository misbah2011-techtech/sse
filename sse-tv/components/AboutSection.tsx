
import React from 'react';
import { motion } from 'framer-motion';

export const AboutSection: React.FC = () => {
  const socials = [
    { name: 'Instagram', url: 'https://www.instagram.com/smaksmakenterprises/' },
    { name: 'Spotify', url: 'https://open.spotify.com/user/31ammtogyz7hqu3ipbmo3ez6dv3u?si=8c8075fef5274a5a' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@smaksmakenterprises' },
  ];

  return (
    <section id="about" className="py-32 border-t border-gray-100">
      <div className="max-w-4xl mx-auto text-center space-y-12">
        <h2 className="text-[11px] tracking-[0.4em] uppercase text-gray-400 font-bold">About SMAKSMAK</h2>
        <p className="text-2xl md:text-4xl font-serif leading-snug text-gray-900 italic">
          "SMAKSMAK Enterprises is an all-original streaming service featuring hundreds of exclusive shows and movies — thrilling dramas, epic sci‑fi, heartwarming comedies, and more — with new releases every week."
        </p>
        
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 pt-8">
          {socials.map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -5 }}
              className="text-xs tracking-[0.3em] uppercase font-bold border-b border-black pb-1 hover:text-gray-400 hover:border-gray-400 transition-all"
            >
              {social.name}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};
