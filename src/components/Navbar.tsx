import React from 'react';
import { motion } from 'motion/react';

export const Navbar: React.FC = () => {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 py-6 backdrop-blur-sm bg-black/10"
    >
      <div id="nav-logo" className="flex items-center">
        <img
          src="logo/logo.png"
          alt="ALRESCIA logo"
          className="h-6 sm:h-7 md:h-10 w-auto object-contain"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
      </div>
      <div id="nav-links" className="hidden md:flex items-center gap-12 text-xs font-light uppercase tracking-[0.4em] text-white/40">
        <a href="#about" className="hover:text-gold-gradient transition-all duration-300">About</a>
        <a href="#projects" className="hover:text-gold-gradient transition-all duration-300">Projects</a>
        <a href="#contact" className="hover:text-gold-gradient transition-all duration-300">Contact</a>
      </div>
      <div id="nav-cta" className="flex items-center">
  <a 
    href="https://ko-fi.com/alrescia"
    target="_blank"
    rel="noopener noreferrer"
    className="px-3 py-2 sm:px-4 sm:py-2 border border-brand/20 rounded-full text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-brand hover:bg-brand hover:text-black transition-all duration-500 inline-block text-center"
  >
    Buy Me A Coffee
  </a>
</div>
    </motion.nav>
  );
};
