import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, Code } from 'lucide-react';
import { useData } from '../context/DataContext';

const About: React.FC = () => {
  const { content } = useData();
  const { about } = content;
  const ref = useRef<HTMLDivElement>(null);

  // Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 500, damping: 50 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 50 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseXRel = e.clientX - rect.left;
    const mouseYRel = e.clientY - rect.top;
    const xPct = mouseXRel / width - 0.5;
    const yPct = mouseYRel / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section id="about" className="py-32 px-6 relative bg-dark-bg">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        <div className="relative order-2 lg:order-1">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            About <span className="text-neon-blue">Me</span>
          </motion.h2>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 leading-relaxed mb-8 text-lg space-y-4 whitespace-pre-line"
          >
            {about.bio}
          </motion.div>

          <div className="mb-10">
             <h4 className="text-white font-bold mb-4 flex items-center gap-2">
                <Code size={20} className="text-neon-purple" /> Technical Arsenal
             </h4>
            <div className="flex flex-wrap gap-3">
              {about.skills.map((skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-neon-blue font-medium hover:bg-neon-blue hover:text-black transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Experience & Stats */}
          <div className="space-y-8">
             {/* Role */}
             <div className="border-l-2 border-neon-blue pl-6 relative">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-2 border-neon-blue"></span>
                <h3 className="text-xl font-bold text-white">{about.role}</h3>
                <span className="text-sm text-gray-500">{about.experienceYears}</span>
             </div>

             {/* Education */}
             <div className="border-l-2 border-gray-700 pl-6 relative">
                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-2 border-gray-700"></span>
                <h3 className="text-xl font-bold text-white">Education</h3>
                <p className="text-gray-400 mt-1">Class 11 Science (Self-Learning Approach)</p>
             </div>
          </div>
        </div>

        {/* Right Column - Image & Accomplishments */}
        <div className="flex flex-col gap-8 order-1 lg:order-2">
          <div className="perspective-1000 flex justify-center lg:justify-end">
            <motion.div
              ref={ref}
              style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative w-full max-w-[400px] aspect-[3/4] rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-md shadow-2xl"
            >
              <div style={{ transform: "translateZ(50px)" }} className="absolute inset-4 rounded-xl overflow-hidden bg-black">
                  {/* Dynamic Image from DataContext */}
                  <div className="w-full h-full bg-gradient-to-b from-gray-800 to-black flex items-center justify-center text-gray-600 relative">
                    <div 
                      className="absolute inset-0 bg-cover bg-center opacity-80 grayscale hover:grayscale-0 transition-all duration-500"
                      style={{ backgroundImage: `url('${about.profileImage}')` }}
                    ></div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-90" />
                  </div>
                  
                  <div className="absolute bottom-6 left-6 z-10">
                    <h3 className="text-2xl font-bold text-white">Zaheer</h3>
                    <p className="text-neon-blue font-medium">Creative Concept Builder</p>
                  </div>
              </div>
            </motion.div>
          </div>

          {/* Accomplishments Cards */}
          <div className="grid grid-cols-2 gap-4">
             {about.accomplishments.map((acc, index) => (
               <motion.div 
                 key={index}
                 whileHover={{ y: -5 }}
                 className="bg-white/5 border border-white/10 p-4 rounded-xl text-center"
               >
                  <h4 className={`text-3xl font-bold mb-1 ${index % 2 === 0 ? 'text-neon-purple' : 'text-neon-blue'}`}>{acc.value}</h4>
                  <p className="text-xs text-gray-400 uppercase tracking-wide">{acc.label}</p>
               </motion.div>
             ))}
             <motion.div 
               whileHover={{ y: -5 }}
               className="bg-white/5 border border-white/10 p-4 rounded-xl text-center col-span-2"
             >
                <Award className="w-6 h-6 text-white mx-auto mb-2" />
                <p className="text-sm text-gray-300">Daily use of advanced AI tools for creative & technical solutions.</p>
             </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;