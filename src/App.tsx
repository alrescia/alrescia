/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react';
import { StarBackground } from './components/StarBackground';
import { Navbar } from './components/Navbar';
import { ExternalLink, Github, Mail, Linkedin, Instagram, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "AR Matrix",
    description: "AR Matrix FZC LLC is a UAE-based IT solutions company delivering reliable, innovative and scalable technology services across multiple industries.",
    tags: ["Industrial", "Next.js", "UI/UX"],
    category: "Professional",
    url: "https://portfolio-ar-snowy.vercel.app/"
  },
  {
    id: 2,
    title: "Rêvance Photobooth",
    description: "An interactive photobooth capturing 5 photos every 3 seconds into a vertical strip with custom filters and borders.",
    tags: ["Interactive", "Photobooth", "UI/UX"],
    category: "Creative",
    url: "https://revance.netlify.app"
  },
  {
    id: 3,
    title: "Santé Education",
    description: "Infection prevention educational platform featuring curated resources and an automated certification pathway.",
    tags: ["Education", "Certification"],
    category: "Health",
    url: "https://alrescia.github.io/sante"
  },
  {
    id: 4,
    title: "Class 10K",
    description: "A centralized digital hub for class management, school timings, and interactive multimedia resource sharing.",
    tags: ["Community", "Static-web"],
    category: "Education",
    url: ""
  },
  {
    id: 5,
    title: "SIS Juwaiza",
    description: "Complete architectural redesign of the official school portal with modern navigation and aesthetic systems.",
    tags: ["UI/UX", "Architecture"],
    category: "Professional",
    url: "https://alrescia.github.io/sisjuwaiza"
  },
  {
    id: 6,
    title: "IESTea - Confessions",
    description: "A community platform that allows students to share anonymous school gossip, utilizing AI-driven moderation to filter content before automatically cross-posting to Instagram.",
    tags: ["Gossip", "Community"],
    category: "Media",
    url: "https://iestea.netlify.app"
  },
  {
    id: 7,
    title: "Sanara Trading",
    description: "Commercial portal for foodstuff trading highlighting inventory and B2B contact channels.",
    tags: ["Business", "Trading"],
    category: "E-Commerce",
    url: "https://alrescia.github.io/sanara"
  },
  {
    id: 8,
    title: "Chat",
    description: "A straightforward, lightweight group chatting platform designed for effortless connection with friends.",
    tags: ["Real-time", "Firebase"],
    category: "Social",
    url: "https://alrescia.github.io/chat"
  },
  {
    id: 9,
    title: "Mind-reader",
    description: "An online game exploring algorithmic magic. Can you decipher the logic behind the mind-reading system?",
    tags: ["Game", "Algorithm"],
    category: "Interactive",
    url: "https://alrescia.github.io/aravamindread"
  }
];

const getThumbnailPath = (projectId: number) => `/thumbnails/${projectId}.png`;

export default function App() {
  const { scrollYProgress } = useScroll();
  const [splashVisible, setSplashVisible] = useState(true);
  const [splashExit, setSplashExit] = useState(false);

  const name = "Aravind Shiju";

  useEffect(() => {
    const handlePageLoad = () => {
      setTimeout(() => setSplashExit(true), 2000);
    };

    if (document.readyState === 'complete') {
      handlePageLoad();
    } else {
      window.addEventListener('load', handlePageLoad);
      return () => window.removeEventListener('load', handlePageLoad);
    }
  }, []);

  return (
    <div className="relative min-h-screen text-white overflow-x-hidden selection:bg-brand selection:text-white bg-black">
      <AnimatePresence>
        {splashVisible && (
          <motion.div
            key="splash"
            initial={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            animate={splashExit ? { opacity: 0, x: '100%', filter: 'blur(20px)' } : { opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: 'easeInOut' }}
            onAnimationComplete={() => {
              if (splashExit) {
                setSplashVisible(false);
              }
            }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black"
          >
            <img
              src="/logo/logo.png"
              alt="ALRESCIA logo"
              className="w-40 h-40 md:w-52 md:h-52 object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="noise-overlay" />
      <StarBackground />
      <Navbar />

      <main className="relative z-10">
        {/* Hero Section */}
        <section id="hero" className="h-screen flex flex-col items-center justify-center px-4 pt-20">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="flex justify-center mb-12"
            >
              <div className="relative h-12 w-12 flex items-center justify-center">
                <div className="absolute inset-0 bg-brand/20 blur-xl rounded-full animate-pulse" />
                <div className="h-[1px] w-8 bg-brand/50" />
              </div>
            </motion.div>
            
            <motion.h1 
              id="hero-name" 
              initial={{ y: "40%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ 
                duration: 2.5, 
                delay: 0.5, 
                ease: [0.16, 1, 0.3, 1] 
              }}
              className="text-7xl md:text-[10rem] lg:text-[12rem] font-calligraphy tracking-normal leading-none flex justify-center pb-0 pt-10 text-gold-gradient drop-shadow-[0_0_20px_rgba(255,227,172,0.15)]"
            >
              {name}
            </motion.h1>

            <motion.p 
              id="hero-tagline" 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.2, duration: 1 }}
              className="text-xs md:text-lg font-medium text-white/80 tracking-[0.6em] uppercase mb-8 mt-2"
            >
              Creative Developer & UI/UX Designer
            </motion.p>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.2, duration: 2 }}
            >
              <a href="#about" className="group flex flex-col items-center gap-4 text-[9px] uppercase tracking-[0.3em] text-white/20 hover:text-white transition-colors duration-500">
                explore
                <motion.div 
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-[1px] h-10 bg-gradient-to-b from-brand/50 to-transparent"
                />
              </a>
            </motion.div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-40 px-8 max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2 }}
            viewport={{ once: true }}
          >
            <p className="text-brand uppercase tracking-[0.4em] text-[10px] font-bold mb-6">Introduction</p>
            <h2 id="about-title" className="text-5xl md:text-7xl mb-12 font-display font-medium leading-[1.2] tracking-normal text-gold-dim">
              Crafting <span className="italic text-white/8 block mt-2">Digital Intuition</span>
            </h2>
            <div id="about-content" className="space-y-8 text-white/50 leading-relaxed font-light text-xl">
              <p>
                Hey, I’m <span className="text-white font-medium">Aravind Shiju</span>. I’m a 19-year-old student who got into web dev because I was curious about how cool websites are actually made. That curiosity turned into a daily habit of opening a code editor and trying to build things myself.
              </p>
              <p>
                Right now, I'm comfortable working with <span className="text-white">HTML, CSS, and JavaScript</span>. I focus on keeping things simple, a clean, responsive layouts that work properly and feel smooth to use.
              </p>
              <p>
                Since I'm still learning, I’m currently diving into <span className="text-white">React and Node.js</span> to level up. I'm just taking it one project at a time, figuring out the backend stuff, and trying to build cooler things than I did yesterday.
              </p>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6 relative"
          >
            <div className="absolute inset-0 bg-brand/5 blur-[120px] -z-10 rounded-full" />
            <div className="space-y-6 pt-12">
              <div className="aspect-square rounded-[2rem] bg-white/[0.03] border border-white/5 flex items-center justify-center p-8 backdrop-blur-sm group hover:border-brand/40 transition-all duration-700">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <p className="text-4xl font-serif mb-1">HTML</p>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">Structure</p>
                </div>
              </div>
              <div className="aspect-square rounded-[2rem] bg-white/[0.03] border border-white/5 flex items-center justify-center p-8 backdrop-blur-sm group hover:border-brand/40 transition-all duration-700">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <p className="text-4xl font-serif mb-1">JS</p>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">Behavior</p>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <div className="aspect-square rounded-[2rem] bg-white/[0.03] border border-white/5 flex items-center justify-center p-8 backdrop-blur-sm group hover:border-brand/40 transition-all duration-700">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <p className="text-4xl font-serif mb-1">CSS</p>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-white/20">Style</p>
                </div>
              </div>
              <div className="aspect-square rounded-[2rem] bg-brand/[0.03] border border-brand/20 flex items-center justify-center p-8 backdrop-blur-sm group hover:border-brand/60 transition-all duration-700">
                <div className="text-center group-hover:scale-110 transition-transform duration-500">
                  <p className="text-4xl font-serif mb-2 text-brand">React</p>
                  <p className="text-[8px] uppercase tracking-[0.3em] text-brand/40">Scale</p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-28 md:py-40 px-4 md:px-8">
          <div className="max-w-6xl mx-auto mb-20 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <p className="text-brand uppercase tracking-[0.5em] text-[10px] mb-6 font-bold">Showcase</p>
              <h2 id="projects-title" className="text-5xl md:text-8xl font-serif font-medium tracking-tighter text-gold-gradient">Feature <span className="italic text-white/30">Creations</span></h2>
            </motion.div>
          </div>

          <div id="projects-grid" className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
            {projects.map((project, index) => (
              <motion.a
                key={project.id}
                href={project.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className="group block cursor-pointer p-8 rounded-[3rem] bg-white/[0.03] backdrop-blur-xl border border-white/10 hover:border-brand/40 transition-all duration-700 hover:bg-white/[0.05]"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-8 border border-white/5 bg-white/[0.02]">
                  <img
                    src={getThumbnailPath(project.id)}
                    alt={`${project.title} thumbnail`}
                    className="w-full h-full object-cover grayscale transition-all duration-1000 group-hover:grayscale-0 group-hover:scale-105 opacity-40 group-hover:opacity-100"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                      e.currentTarget.alt = '';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-6 right-6 p-3 rounded-full bg-black/40 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
                
                <div className="space-y-4 px-2">
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand">
                      {project.category}
                    </span>
                    <div className="h-[1px] w-8 bg-white/10" />
                  </div>
                  <h3 className="text-3xl font-serif font-medium tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-white/70 md:text-white/60 font-light text-sm md:text-base leading-7 md:leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[9px] uppercase tracking-[0.2em] text-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-8 border-t border-white/5">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <h2 id="contact-title" className="text-5xl md:text-8xl font-serif font-medium mb-12 pb-16 tracking-tight text-gold-gradient leading-[1.2]">
                Let's Build <span className="italic">Together</span>.
              </h2>
              <div id="contact-links" className="flex flex-wrap justify-center gap-6 text-sm uppercase tracking-[0.3em] text-white/40">
                <a href="mailto:alresciatech@gmail.com" className="bg-white/[0.04] hover:bg-white/[0.08] text-white px-6 py-3 rounded-xl flex items-center gap-3 border border-white/5 transition-all duration-300">
                  <Mail className="w-4 h-4" /> Email
                </a>
                <a href="https://www.linkedin.com/in/aravind-shiju-42bb94335/" target="_blank" rel="noreferrer" className="bg-white/[0.04] hover:bg-white/[0.08] text-white px-6 py-3 rounded-xl flex items-center gap-3 border border-white/5 transition-all duration-300">
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
                <a href="https://github.com/alrescia" target="_blank" rel="noreferrer" className="bg-white/[0.04] hover:bg-white/[0.08] text-white px-6 py-3 rounded-xl flex items-center gap-3 border border-white/5 transition-all duration-300">
                  <Github className="w-4 h-4" /> Github
                </a>
                <a href="https://www.instagram.com/i3k45/" target="_blank" rel="noreferrer" className="bg-white/[0.04] hover:bg-white/[0.08] text-white px-6 py-3 rounded-xl flex items-center gap-3 border border-white/5 transition-all duration-300">
                  <Instagram className="w-4 h-4" /> Instagram
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="py-12 text-center text-[10px] uppercase tracking-[0.5em] text-white/20 font-medium">
        © 2026 ALRESCIA — ARAVIND SHIJU
      </footer>
    </div>
  );
}
