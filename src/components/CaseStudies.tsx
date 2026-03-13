import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const cases = [
  { title: "Data Lake Case Studies", category: "Data Engineering" },
  { title: "IBM InfoSphere DataStage and Hadoop", category: "Big Data" },
  { title: "Cloud Computing", category: "Infrastructure" },
  { title: "Microsoft Azure", category: "Cloud Services" }
];

const CaseStudies = () => {
  return (
    <section id="case-studies" className="py-24 bg-navy-800/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Proven <span className="text-electric-blue">Success</span>
            </h2>
            <p className="text-gray-400 text-lg">
              Explore how we've helped organizations transform their operations and achieve their technological goals.
            </p>
          </div>
          <button className="shrink-0 px-6 py-3 rounded-full font-medium text-white border border-white/20 hover:bg-white/5 transition-colors">
            View All Cases
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative h-64 md:h-80 rounded-3xl bg-navy-800 border border-white/10 overflow-hidden mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/20 to-navy-900 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display font-bold text-4xl text-white/10 group-hover:text-white/20 transition-colors duration-500">
                    0{index + 1}
                  </span>
                </div>
                <div className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center -rotate-45 group-hover:rotate-0 group-hover:bg-electric-blue transition-all duration-300">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <p className="text-electric-blue text-sm font-medium mb-2">{item.category}</p>
                <h3 className="text-2xl font-display font-semibold group-hover:text-electric-blue transition-colors">
                  {item.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
