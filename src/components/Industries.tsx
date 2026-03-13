import React from 'react';
import { motion } from 'motion/react';

const industries = ["Retail", "ECommerce", "Healthcare", "Banking"];

const Industries = () => {
  return (
    <section id="portfolio" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 text-center">
        <h2 className="text-sm font-bold tracking-widest text-gray-500 uppercase mb-4">Industries We Serve</h2>
      </div>
      
      <div className="relative flex overflow-x-hidden group">
        <div className="animate-marquee whitespace-nowrap flex items-center gap-16 py-4 group-hover:[animation-play-state:paused]">
          {[...industries, ...industries, ...industries, ...industries].map((industry, index) => (
            <span 
              key={index} 
              className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 uppercase"
            >
              {industry}
            </span>
          ))}
        </div>
        
        <div className="absolute top-0 animate-marquee2 whitespace-nowrap flex items-center gap-16 py-4 group-hover:[animation-play-state:paused]">
          {[...industries, ...industries, ...industries, ...industries].map((industry, index) => (
            <span 
              key={index} 
              className="text-5xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white/20 to-white/5 uppercase"
            >
              {industry}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Industries;
