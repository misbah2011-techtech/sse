
import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollSection } from './components/ScrollSection';
import { ValueProps } from './components/ValueProps';
import { CinematicSection } from './components/CinematicSection';
import { ThumbnailCarousel } from './components/ThumbnailCarousel';
import { FAQSection } from './components/FAQSection';
import { UpcomingSection } from './components/UpcomingSection';
import { SpotifySection } from './components/SpotifySection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <main className="relative bg-white text-black min-h-screen selection:bg-black selection:text-white">
      <Header />
      
      <Hero />
      
      <div className="max-w-[1440px] mx-auto px-4 md:px-12">
        <ValueProps />
      </div>

      <ScrollSection />

      <div className="max-w-[1440px] mx-auto px-4 md:px-12 space-y-32 py-20">
        <CinematicSection />
        
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-sm tracking-[0.3em] uppercase mb-2 font-medium">Originals</h2>
            <p className="text-2xl font-serif italic text-gray-500">Endless entertainment at your fingertips</p>
          </div>
          <ThumbnailCarousel />
        </section>

        <section className="py-20 bg-gray-50 rounded-3xl px-8 md:px-16">
          <div className="max-w-4xl mx-auto text-center space-y-6">
             <h2 className="text-sm tracking-[0.3em] uppercase text-gray-500">Watch Live Daily</h2>
             <h3 className="text-4xl md:text-5xl font-serif">Incredible quality true to life picture live streaming worldwide only on SSE.</h3>
             <a 
              href="https://tv.strimm.com/SMAKSmakEnterp/SMAKSmakEnterprises" 
              target="_blank" 
              className="inline-block mt-8 border-b border-black pb-1 hover:text-gray-400 hover:border-gray-500 transition-colors duration-300"
             >
              Explore Live Channel
             </a>
          </div>
        </section>

        <SpotifySection />

        <UpcomingSection />

        <FAQSection />

        <AboutSection />
      </div>

      <Footer />
    </main>
  );
};

export default App;
