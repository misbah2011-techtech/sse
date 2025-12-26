
import React from 'react';
import { motion } from 'framer-motion';
import { getYoutubeThumbnail } from '../utils';

const thumbnailIds = [
  '-cjcQ8sdTiI',
  'Gnq0d7uiJ4o',
  'ZMP7W8O1g54',
  'sRoFC2tMja0',
  'e3nuNICGxp4',
  'LXCVYwfY11c',
  'RBP_Ng-1tQ0',
  'cB4pzBtqoPA',
  'NcCKSFj5MWc',
];

export const ThumbnailCarousel: React.FC = () => {
  const streamUrl = "https://sse-stream.netlify.app/";

  return (
    <div className="relative w-full overflow-hidden py-10">
      <motion.div
        className="flex space-x-6"
        animate={{
          x: [0, -1035],
        }}
        transition={{
          duration: 30,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {[...thumbnailIds, ...thumbnailIds].map((id, index) => (
          <a
            key={`${id}-${index}`}
            href={streamUrl}
            target="_blank"
            className="flex-shrink-0 w-80 group overflow-hidden rounded-xl bg-gray-100 relative"
          >
            <img
              src={getYoutubeThumbnail(id)}
              alt="Show thumbnail"
              className="w-full h-48 object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-[10px] tracking-widest uppercase font-bold bg-white/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/30">
                Stream Now
              </span>
            </div>
          </a>
        ))}
      </motion.div>
    </div>
  );
};
