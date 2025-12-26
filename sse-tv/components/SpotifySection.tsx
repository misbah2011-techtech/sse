
import React from 'react';
import { motion } from 'framer-motion';

export const SpotifySection: React.FC = () => {
  const playlists = [
    "https://open.spotify.com/embed/playlist/758zQIiJtxckCt0vEeYyxG?utm_source=generator",
    "https://open.spotify.com/embed/playlist/4jtVv2L759DXyNtEUQLRCT?utm_source=generator",
    "https://open.spotify.com/embed/playlist/5YnnceSRFFgjbyTRKatf6C?utm_source=generator"
  ];

  return (
    <section className="py-20 space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-[11px] tracking-[0.4em] uppercase text-gray-400 font-bold">Soundtracks</h2>
        <h3 className="text-3xl md:text-4xl font-serif">Stream the best of series, now on Spotify</h3>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {playlists.map((url, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
          >
            <iframe 
              style={{ borderRadius: '12px' }} 
              src={url} 
              width="100%" 
              height="352" 
              frameBorder="0" 
              allowFullScreen={true} 
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
              loading="lazy"
            ></iframe>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
