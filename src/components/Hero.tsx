import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-electric-blue/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTAgMGg0MHY0MEgwVjB6bTM5IDM5VjFoLTM4djM4aDM4eiIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIgZmlsbC1ydWxlPSJldmVub2RkIi8+PC9zdmc+')] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-electric-blue text-sm font-medium mb-6">
            <span className="w-2 h-2 rounded-full bg-electric-blue animate-pulse" />
            Grow your business with us
          </div>
          
          <h1 className="text-5xl md:text-7xl font-display font-semibold leading-[1.1] mb-6 tracking-tight">
            Boost your business with our <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-indigo-400">smart minds</span> today!
          </h1>
          
          <p className="text-lg text-gray-400 mb-8 leading-relaxed max-w-xl">
            Beyond Solutions — AANSEAA Empowers Startups and Enterprises with Innovative Digital Services. Transform your ideas into reality.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <button className="flex items-center gap-2 bg-electric-blue hover:bg-electric-blue-hover text-white px-8 py-4 rounded-full font-medium transition-all hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              Get Started
              <ArrowRight className="w-5 h-5" />
            </button>
            <button className="px-8 py-4 rounded-full font-medium text-white border border-white/20 hover:bg-white/5 transition-colors">
              View Our Work
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          {/* Abstract Tech Graphic */}
          <div className="relative w-full aspect-square">
            <div className="absolute inset-0 rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl overflow-hidden flex items-center justify-center">
              <div className="relative w-3/4 h-3/4">
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 border border-electric-blue/30 rounded-full border-dashed"
                />
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 border border-indigo-400/30 rounded-full"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-32 h-32 bg-gradient-to-br from-electric-blue to-indigo-600 rounded-2xl rotate-12 flex items-center justify-center shadow-2xl">
                    <span className="font-display font-bold text-6xl text-white">A</span>
                  </div>
                </div>
                
                {/* Floating elements */}
                <motion.div 
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-10 left-10 bg-navy-800 p-4 rounded-xl border border-white/10 shadow-xl"
                >
                  <div className="w-12 h-2 bg-electric-blue/50 rounded-full mb-2" />
                  <div className="w-8 h-2 bg-white/20 rounded-full" />
                </motion.div>
                
                 <motion.div 
                  animate={{ y: [10, -10, 10] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute bottom-10 right-10 bg-navy-800 p-4 rounded-xl border border-white/10 shadow-xl flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-indigo-500" />
                  </div>
                  <div>
                    <div className="w-16 h-2 bg-white/50 rounded-full mb-2" />
                    <div className="w-10 h-2 bg-white/20 rounded-full" />
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
