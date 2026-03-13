import React from 'react';
import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const Testimonial = () => {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-electric-blue/5" />
      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
        <Quote className="w-16 h-16 text-electric-blue/40 mx-auto mb-8" />
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-display font-medium leading-tight mb-12"
        >
          "We are a team of highly seasoned tech enthusiasts, confident in our ability to deliver optimal solutions for our clients. With a wealth of experience and innovative thinking, we position ourselves as the ideal partner for your software requirements."
        </motion.h2>
        
        <div className="flex items-center justify-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-blue to-indigo-600 flex items-center justify-center">
            <span className="font-bold text-lg">A</span>
          </div>
          <div className="text-left">
            <p className="font-bold text-lg">AANSEAA Team</p>
            <p className="text-gray-400 text-sm">Leadership</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
