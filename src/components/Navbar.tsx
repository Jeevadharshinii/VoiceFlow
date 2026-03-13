import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code, Cpu, Database, Globe, Smartphone, Zap, ChevronRight, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-900/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center">
            <span className="font-display font-bold text-white text-xl">A</span>
          </div>
          <span className="font-display font-bold text-xl tracking-wide">AANSEAA</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#mission" className="hover:text-white transition-colors">Who We Are</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Industries</a>
          <a href="#case-studies" className="hover:text-white transition-colors">Case Studies</a>
        </div>

        <button className="hidden md:flex items-center gap-2 bg-electric-blue hover:bg-electric-blue-hover text-white px-5 py-2.5 rounded-full text-sm font-medium transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
