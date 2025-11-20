import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { useData } from '../context/DataContext';

const Testimonials: React.FC = () => {
  const { content } = useData();

  return (
    <section className="py-32 px-6 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-display font-bold text-center mb-16"
        >
          Client <span className="text-neon-purple">Stories</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.testimonials.map((t, index) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-panel p-8 rounded-2xl relative group hover:bg-white/5 transition-colors"
            >
              <Quote className="absolute top-8 right-8 text-white/10 group-hover:text-neon-purple/20 transition-colors w-12 h-12" />
              
              <p className="text-gray-300 mb-8 relative z-10 leading-relaxed italic">"{t.content}"</p>
              
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div>
                  <h4 className="text-white font-bold">{t.name}</h4>
                  <p className="text-xs text-neon-blue">{t.role}, {t.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
