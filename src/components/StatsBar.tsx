import React from 'react';
import { motion } from 'motion/react';

const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "12", label: "Industries Covered" },
  { value: "110", label: "Experts" },
];

const StatsBar = () => {
  return (
    <section className="relative z-20 -mt-10 max-w-5xl mx-auto px-6">
      <div className="bg-navy-800/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center pt-8 md:pt-0 first:pt-0"
            >
              <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                {stat.value}
              </h3>
              <p className="text-gray-400 font-medium uppercase tracking-wider text-sm">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
