
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getYoutubeThumbnail } from '../utils';

type TabType = 'upcoming' | 'watch-now';

export const UpcomingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('upcoming');

  return (
    <section className="py-20 space-y-12">
      <div className="flex flex-col items-center space-y-8">
        <div className="flex space-x-8 border-b border-gray-100 w-full justify-center">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`pb-4 text-xs tracking-[0.3em] uppercase font-bold transition-all relative ${
              activeTab === 'upcoming' ? 'text-black' : 'text-gray-300 hover:text-gray-500'
            }`}
          >
            Upcoming
            {activeTab === 'upcoming' && (
              <motion.div
                layoutId="tab-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
              />
            )}
          </button>
          <button
            onClick={() => setActiveTab('watch-now')}
            className={`pb-4 text-xs tracking-[0.3em] uppercase font-bold transition-all relative ${
              activeTab === 'watch-now' ? 'text-black' : 'text-gray-300 hover:text-gray-500'
            }`}
          >
            Watch Now
            {activeTab === 'watch-now' && (
              <motion.div
                layoutId="tab-underline"
                className="absolute bottom-0 left-0 right-0 h-0.5 bg-black"
              />
            )}
          </button>
        </div>

        <div className="w-full">
          <AnimatePresence mode="wait">
            {activeTab === 'upcoming' ? (
              <motion.div
                key="upcoming-content"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="max-w-5xl mx-auto"
              >
                <div className="group cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                  <div className="relative aspect-video overflow-hidden rounded-3xl shadow-2xl">
                    <img
                      src={getYoutubeThumbnail('imxTFxBN2gI')}
                      alt="Pengu And Bab"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors" />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-4xl md:text-5xl font-serif leading-tight">Pengu And Bab: The Impossible Case Season 2</h3>
