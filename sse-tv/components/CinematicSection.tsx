
import React from 'react';
import { motion } from 'framer-motion';
import { getYoutubeThumbnail } from '../utils';

export const CinematicSection: React.FC = () => {
  return (
    <section className="py-20 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
      <div className="space-y-8">
        <h2 className="text-[11px] tracking-[0.4em] uppercase text-gray-400">Superior Tech</h2>
        <h3 className="text-5xl md:text-7xl font-serif leading-tight">Cinematic Experience.</h3>
        <div className="space-y-6 text-xl text-gray-600 leading-relaxed">
          <p>True-to-life picture. Unreal sound. 4K picture.</p>
          <p>
            Eye-popping details leap out of the darkest shadows and brightest highlights with advanced HDR formats like Dolby Vision — and HDR10+. So everything you watch is worthy of your biggest screen.
          </p>
        </div>
      </div>
      <div className="relative group">
        <div className="absolute -inset-4 bg-gray-100 rounded-3xl -z-10 transition-transform group-hover:scale-105 duration-700" />
        <img 
          src={getYoutubeThumbnail('cB4pzBtqoPA')} 
          alt="Cinematic Experience" 
          className="w-full aspect-[16/9] md:aspect-[4/5] object-cover rounded-2xl shadow-xl grayscale"
        />
      </div>
    </section>
  );
};
