
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface FAQItem {
  question: string;
  // Use React.ReactNode to cover both string and JSX elements
  answer: React.ReactNode;
}

export const FAQSection: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "What is SMAKSmak Enterprises TV?",
      answer: "SMAKSmak Enterprises TV is an all-original streaming service featuring hundreds of exclusive shows and movies — thrilling dramas, epic sci‑fi, feel-good comedies, and more — with new releases every week."
    },
    {
      question: "How can I watch it?",
      answer: (
        <span>
          Watch SSE TV on popular smart TVs, and AirPlay-enabled TVs with the Apple TV app — or watch online at{" "}
          <a href="https://sse-stream.netlify.app/" className="underline">https://sse-stream.netlify.app/</a>
        </span>
      )
    },
    {
      question: "What does it cost?",
      answer: "SSE TV is completely free of cost."
    },
    {
      question: "Are there commercials? And can I watch on demand?",
      answer: "SSE are always commercial-free. New movies and series are added every Wednesday and Friday, though some shows release all episodes at once. You can watch them on demand anytime, anywhere."
    },
    {
      question: "Do I need an Apple TV 4K?",
      answer: "No, you don’t. While Apple TV 4K — with 4K HDR and Dolby Atmos sound — is the ultimate way to experience Apple TV, the original shows and movies on Apple TV are always available on the Apple TV app on your favorite devices."
    }
  ];

  return (
    <section className="py-32">
      <div className="max-w-2xl mx-auto space-y-12">
        <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-serif">Questions? Answers.</h2>
          <p className="text-gray-400 mt-4 tracking-widest uppercase text-[10px]">Select a question to learn more</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className="w-full text-left p-6 border border-gray-100 hover:border-black rounded-2xl transition-all duration-300 group flex justify-between items-center"
            >
              <span className="text-lg font-medium">{faq.question}</span>
              <span className="text-2xl group-hover:rotate-45 transition-transform">+</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIdx !== null && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveIdx(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-white w-full max-w-lg p-10 rounded-3xl shadow-2xl space-y-6"
            >
              <h4 className="text-2xl font-serif">{faqs[activeIdx].question}</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                {faqs[activeIdx].answer}
              </p>
              <button
                onClick={() => setActiveIdx(null)}
                className="w-full py-4 bg-black text-white tracking-widest uppercase text-xs rounded-xl"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};