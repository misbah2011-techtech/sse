
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-gray-100 py-20 bg-white">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center space-y-12 md:space-y-0">
          <div className="space-y-4">
            <p className="text-3xl font-bold tracking-tighter">SMAK<span className="font-light">Smak</span></p>
            <p className="text-gray-400 text-sm max-w-xs leading-relaxed">
              Experience the best in original cinematic storytelling. Exclusive films, series, and live streams.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-300">Streaming</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://sse-films.netlify.app/" className="hover:text-gray-400 transition-colors">Films</a></li>
                <li><a href="https://sse-television.netlify.app/" className="hover:text-gray-400 transition-colors">Television</a></li>
                <li><a href="https://tv.strimm.com/SMAKSmakEnterp/SMAKSmakEnterprises" className="hover:text-gray-400 transition-colors">Live TV</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-300">Social</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://www.instagram.com/smaksmakenterprises/" target="_blank" className="hover:text-gray-400 transition-colors">Instagram</a></li>
                <li><a href="https://open.spotify.com/user/31ammtogyz7hqu3ipbmo3ez6dv3u?si=8c8075fef5274a5a" target="_blank" className="hover:text-gray-400 transition-colors">Spotify</a></li>
                <li><a href="https://www.tiktok.com/@smaksmakenterprises" target="_blank" className="hover:text-gray-400 transition-colors">TikTok</a></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="text-[10px] tracking-[0.3em] uppercase font-bold text-gray-300">Help</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="https://sse-schedule.netlify.app/" className="hover:text-gray-400 transition-colors">Schedule</a></li>
                <li><a href="https://sse-stream.netlify.app/" className="hover:text-gray-400 transition-colors">Support</a></li>
                <li><a href="#about" className="hover:text-gray-400 transition-colors">About</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-gray-50 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest font-medium">
          <p>© {new Date().getFullYear()} SMAKSmak Enterprises. All rights reserved.</p>
          <p className="mt-4 md:mt-0">Made for the Cinematic Experience</p>
        </div>
      </div>
    </footer>
  );
};
