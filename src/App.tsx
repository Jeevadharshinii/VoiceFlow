/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsBar from './components/StatsBar';
import Services from './components/Services';
import MissionVision from './components/MissionVision';
import Industries from './components/Industries';
import CaseStudies from './components/CaseStudies';
import Testimonial from './components/Testimonial';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-navy-900 text-white selection:bg-electric-blue selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <MissionVision />
        <Industries />
        <CaseStudies />
        <Testimonial />
      </main>
      <Footer />
    </div>
  );
}
