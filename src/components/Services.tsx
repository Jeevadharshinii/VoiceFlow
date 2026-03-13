import React from 'react';
import { motion } from 'motion/react';
import { Globe, Code2, Cpu, BrainCircuit, Wrench, Smartphone } from 'lucide-react';

const services = [
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Digital Transformation",
    description: "As the world undergoes a digital shift, it becomes imperative to proactively advance and actively participate in this transformative revolution. Our team is prepared to facilitate this digital transformation via software development and digital services."
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "Bespoke Development",
    description: "Each organization possesses its distinct business style and uniqueness. To address the evolving requirements of your business, you require an application tailored to accommodate these highly specific needs. Our team is prepared to elevate your business."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "IoT",
    description: "The Internet of Things (IoT) has ascended the ranks, emerging as a highly potent technological solution in contemporary times. Invite our team of IoT experts to seamlessly integrate into your development process and begin generating prompt outcomes."
  },
  {
    icon: <BrainCircuit className="w-6 h-6" />,
    title: "Artificial Intelligence",
    description: "AI is here. And it is disrupting industries, communities and the world at large. For your business, it's no longer a \"nice to have\" but an imperative that should be woven into the core fabric of your enterprise."
  },
  {
    icon: <Wrench className="w-6 h-6" />,
    title: "Contracted Support",
    description: "We are committed to providing sustained support for your IT team over the long term, addressing everything from end-of-life legacy platforms to classic technology. Count on us for ongoing assistance, support, and enhancement."
  },
  {
    icon: <Smartphone className="w-6 h-6" />,
    title: "Mobile Applications",
    description: "Embracing mobile technology can optimize your business operations, fostering increased focus and more engaging communication with customers, vendors, and employees. Our team is dedicated to ensuring the success of your mobile strategy."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
            Innovative <span className="text-electric-blue">Digital Services</span>
          </h2>
          <p className="text-gray-400 text-lg">
            We provide comprehensive solutions tailored to your unique business needs, driving growth and efficiency through cutting-edge technology.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white/[0.02] border border-white/5 rounded-3xl p-8 hover:bg-white/[0.04] transition-colors overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-electric-blue to-indigo-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              
              <div className="w-14 h-14 rounded-2xl bg-electric-blue/10 flex items-center justify-center text-electric-blue mb-6 group-hover:scale-110 group-hover:bg-electric-blue group-hover:text-white transition-all duration-300">
                {service.icon}
              </div>
              
              <h3 className="text-2xl font-display font-semibold mb-4 text-white">
                {service.title}
              </h3>
              
              <p className="text-gray-400 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
