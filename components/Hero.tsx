import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import { useData } from '../context/DataContext';

const Hero: React.FC = () => {
  const { content } = useData();
  const { hero } = content;
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  
  const handleDownloadCv = (e: React.MouseEvent) => {
    if (!content.settings.cvUrl || content.settings.cvUrl === '#' || content.settings.cvUrl.trim() === '') {
      e.preventDefault();
      alert("CV link has not been uploaded/set in the Admin Panel yet.");
    }
    // If a URL exists, let the anchor tag handle the navigation
  };

  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('projects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Extract name from headline for styling
  const nameMatch = hero.headline.match(/Zaheer/i);
  const headlinePrefix = nameMatch ? hero.headline.split(nameMatch[0])[0] : hero.headline;
  const name = nameMatch ? nameMatch[0] : "";

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-dark-bg z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-neon-blue/10 blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-neon-purple/10 blur-[120px] animate-pulse" style={{animationDelay: '2s'}} />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </div>

      {/* 3D Floating Shapes */}
      <motion.div style={{ y: y1, x: -100 }} className="absolute left-[10%] top-[20%] w-24 h-24 border border-white/10 backdrop-blur-sm rounded-xl transform rotate-12 z-0" />
      <motion.div style={{ y: y2, x: 100 }} className="absolute right-[15%] bottom-[20%] w-32 h-32 border border-neon-blue/20 backdrop-blur-sm rounded-full z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-4 px-4 py-1 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
        >
          <span className="text-sm text-gray-300 font-light tracking-widest uppercase">Available for Freelance</span>
          <span className="ml-2 inline-block w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_#22c55e]"></span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-display font-bold text-white leading-tight tracking-tight mb-4"
        >
          {headlinePrefix} <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">{name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-6"
        >
          <h2 className="text-2xl md:text-3xl text-gray-300 font-light">
            {hero.subHeadline}
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 font-light"
        >
          {hero.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col md:flex-row gap-4 justify-center items-center"
        >
          <a 
            href="#projects"
            onClick={handleViewProjects}
            className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden cursor-pointer"
          >
            <span className="relative z-10 flex items-center gap-2">
              View Work <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-neon-blue transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out -z-0 opacity-50" />
          </a>

          <a 
            href={content.settings.cvUrl || '#'}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleDownloadCv}
            className="group flex items-center gap-2 px-8 py-4 border border-white/20 rounded-full text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            <span>Download CV</span>
            <Download size={18} className="group-hover:translate-y-1 transition-transform" />
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-neon-blue to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;