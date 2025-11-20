import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navItems = ['Home', 'About', 'Projects', 'Services', 'Contact'];

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 w-full z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center relative z-50">
        <a 
          href="#home" 
          className="text-2xl font-display font-bold text-white tracking-tighter cursor-pointer" 
          onClick={handleLogoClick}
        >
          Z<span className="text-neon-blue">.</span>
        </a>

        <div className="hidden md:flex items-center gap-8 p-3 rounded-full glass-panel px-8">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={(e) => handleNavClick(e, item.toLowerCase())}
              className="text-sm text-gray-300 hover:text-neon-blue transition-colors uppercase tracking-wide font-medium cursor-pointer"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a 
            href="#contact" 
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden md:block border border-neon-blue/30 text-neon-blue px-6 py-2 rounded-full text-sm font-semibold hover:bg-neon-blue/10 transition-all hover:scale-105 cursor-pointer"
          >
            Let's Talk
          </a>

          <button 
            className="md:hidden text-white p-2 hover:text-neon-blue transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden absolute top-full left-0 w-full px-4 pb-4"
          >
            <div className="glass-panel rounded-2xl p-6 flex flex-col items-center space-y-6 bg-[#050505]/95 border border-white/10 backdrop-blur-2xl shadow-2xl">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-lg text-gray-300 hover:text-neon-blue transition-colors uppercase tracking-wide font-medium w-full text-center py-2 cursor-pointer"
                  onClick={(e) => handleNavClick(e, item.toLowerCase())}
                >
                  {item}
                </a>
              ))}
              <a 
                href="#contact" 
                className="border border-neon-blue/30 text-neon-blue px-8 py-3 rounded-full text-sm font-semibold hover:bg-neon-blue/10 transition-all w-full text-center cursor-pointer"
                onClick={(e) => handleNavClick(e, 'contact')}
              >
                Let's Talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;