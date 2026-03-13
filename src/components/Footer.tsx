import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-navy-900 pt-24 pb-12 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
             <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-electric-blue rounded-lg flex items-center justify-center">
                <span className="font-display font-bold text-white text-xl">A</span>
              </div>
              <span className="font-display font-bold text-xl tracking-wide">AANSEAA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Empowering Startups and Enterprises with Innovative Digital Services.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Contact</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-electric-blue shrink-0" />
                <div>
                  <p>+91 96004 74842</p>
                  <p>+91 97895 98428</p>
                  <p>+1 (615) 502-2132</p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-electric-blue shrink-0" />
                <p>info@aanseaa.com</p>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {['Home', 'Who We Are', 'Our Group Companies', 'Products', 'Services', 'Careers', 'Employee Login', 'Contact Us'].map((link) => (
                <li key={link}>
                  <a href="#" className="hover:text-electric-blue transition-colors">{link}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-semibold text-lg mb-6">Services</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              {[
                'Custom Application Development',
                'Mobile & Web Application',
                'Managed Services',
                'Data Services',
                'IoT Development',
                'DevOps and Cloud',
                'Staff Augmentation'
              ].map((service) => (
                <li key={service}>
                  <a href="#" className="hover:text-electric-blue transition-colors">{service}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>Copyright © 2025 - Aanseaa Technologies Private Limited, All Rights Reserved.</p>
          <p>CIN: U72900KA2022PTC156344</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
