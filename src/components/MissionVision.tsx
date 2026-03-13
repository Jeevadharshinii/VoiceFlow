import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

const tabs = [
  { id: 'mission', label: 'Our Mission' },
  { id: 'vision', label: 'Our Vision' },
  { id: 'values', label: 'Core Values' },
];

const content = {
  mission: [
    "Optimizing workflows to automate processes and enhance efficiency",
    "Provide outstanding services tailored to our customers' needs",
    "Accelerate growth through the collaborative integration of people, processes, and technology"
  ],
  vision: [
    "To be the globally recognized partner of choice for digital transformation.",
    "Empowering businesses to thrive in a rapidly evolving technological landscape.",
    "Fostering a culture of continuous innovation and excellence."
  ],
  values: [
    "Integrity and transparency in all our engagements.",
    "Relentless pursuit of quality and customer satisfaction.",
    "Collaboration, respect, and empowerment of our team members."
  ]
};

const MissionVision = () => {
  const [activeTab, setActiveTab] = useState('mission');

  return (
    <section id="mission" className="py-24 bg-navy-800/30 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">
              Driving the future of <br/>
              <span className="text-electric-blue">technology</span>
            </h2>
            
            <div className="flex gap-4 mb-8 border-b border-white/10 pb-4 overflow-x-auto hide-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    activeTab === tab.id 
                      ? 'bg-electric-blue text-white' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="min-h-[150px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  {content[activeTab as keyof typeof content].map((item, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-electric-blue shrink-0 mt-0.5" />
                      <p className="text-gray-300 leading-relaxed">{item}</p>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden relative">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
                alt="Team collaboration" 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900 via-navy-900/40 to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-navy-900/80 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                <p className="text-lg font-medium text-white italic">
                  "We position ourselves as the ideal partner for your software requirements."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
