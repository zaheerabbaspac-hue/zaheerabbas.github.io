import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, PenTool, Smartphone, Lightbulb, Code, Server, Globe } from 'lucide-react';
import { useData } from '../context/DataContext';

const iconMap: { [key: string]: React.ReactNode } = {
  Sparkles: <Sparkles size={32} />,
  PenTool: <PenTool size={32} />,
  Smartphone: <Smartphone size={32} />,
  Lightbulb: <Lightbulb size={32} />,
  Code: <Code size={32} />,
  Server: <Server size={32} />,
  Globe: <Globe size={32} />
};

const Services: React.FC = () => {
  const { content } = useData();

  return (
    <section id="services" className="py-32 px-6 bg-dark-bg relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-neon-blue tracking-widest uppercase text-sm font-semibold"
          >
            My Expertise
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold mt-2"
          >
            Solutions I <span className="text-white">Deliver</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {content.services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-neon-blue/30 hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-black/50 flex items-center justify-center text-neon-blue mb-6 group-hover:scale-110 transition-transform duration-300 border border-white/10">
                  {iconMap[service.icon] || <Sparkles size={32} />}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{service.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
