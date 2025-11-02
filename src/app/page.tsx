'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BitmojiAnimation from './components/ui/front-face';
import { TypewriterEffect } from '@/components/ui/typewriter-effect';
import ThemeSwitch from '@/components/ui/ThemeSwitch';
import AboutMe from './components/main/Aboutme';
import Skills from './components/main/Skills';
import Resume from './components/main/Resume';
import Project from './components/main/Project';
import Experience from './components/main/Experience';
import Contact from './components/main/Contact';
import { useTheme } from '@/contexts/ThemeContext';
import { cn } from '@/lib/utils';
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from '@/components/ui/resizable-navbar';

const phrases = [
  { text: 'ROBOTICS VISIONARY' },
  { text: 'AUTOMATION ENGINEER' },
  { text: 'ASU SECTION LEADER' },
  { text: 'HARDWARE + AI MAKER' },
];

const sections = [
  { id: 'home', title: 'Home' },
  { id: 'aboutme', title: 'About' },
  { id: 'projects', title: 'Projects' },
  { id: 'skills', title: 'Skills' },
  { id: 'resume', title: 'Resume' },
  { id: 'experience', title: 'Experience' },
  { id: 'contact', title: 'Contact' },
];

const auroraLayers: Record<string, { base: string; overlay: string }> = {
  home: {
    base: 'linear-gradient(135deg, rgba(56, 189, 248, 0.35) 0%, rgba(59, 130, 246, 0.45) 45%, rgba(147, 197, 253, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 50% 20%, rgba(244, 114, 182, 0.35), transparent 55%), radial-gradient(circle at 80% 70%, rgba(34, 211, 238, 0.35), transparent 60%)',
  },
  aboutme: {
    base: 'linear-gradient(140deg, rgba(16, 185, 129, 0.35) 0%, rgba(56, 189, 248, 0.35) 50%, rgba(99, 102, 241, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 20% 80%, rgba(56, 189, 248, 0.35), transparent 60%), radial-gradient(circle at 80% 30%, rgba(236, 72, 153, 0.35), transparent 55%)',
  },
  projects: {
    base: 'linear-gradient(130deg, rgba(59, 130, 246, 0.35) 0%, rgba(190, 242, 100, 0.35) 50%, rgba(129, 140, 248, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 25% 25%, rgba(110, 231, 183, 0.35), transparent 55%), radial-gradient(circle at 70% 70%, rgba(147, 197, 253, 0.35), transparent 60%)',
  },
  skills: {
    base: 'linear-gradient(135deg, rgba(249, 115, 22, 0.35) 0%, rgba(236, 72, 153, 0.35) 45%, rgba(59, 130, 246, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 25% 75%, rgba(253, 186, 116, 0.35), transparent 60%), radial-gradient(circle at 85% 35%, rgba(244, 114, 182, 0.35), transparent 55%)',
  },
  resume: {
    base: 'linear-gradient(135deg, rgba(34, 211, 238, 0.35) 0%, rgba(165, 180, 252, 0.35) 50%, rgba(59, 130, 246, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 35% 30%, rgba(165, 180, 252, 0.35), transparent 60%), radial-gradient(circle at 70% 70%, rgba(45, 212, 191, 0.35), transparent 55%)',
  },
  experience: {
    base: 'linear-gradient(140deg, rgba(249, 168, 212, 0.35) 0%, rgba(96, 165, 250, 0.35) 45%, rgba(45, 212, 191, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 20% 70%, rgba(244, 114, 182, 0.35), transparent 60%), radial-gradient(circle at 75% 25%, rgba(165, 180, 252, 0.35), transparent 55%)',
  },
  contact: {
    base: 'linear-gradient(140deg, rgba(129, 140, 248, 0.35) 0%, rgba(244, 114, 182, 0.35) 45%, rgba(56, 189, 248, 0.4) 100%)',
    overlay:
      'radial-gradient(circle at 30% 20%, rgba(244, 63, 94, 0.35), transparent 60%), radial-gradient(circle at 75% 80%, rgba(45, 212, 191, 0.35), transparent 55%)',
  },
};

const textAuroras: Record<string, string> = {
  home: 'linear-gradient(90deg, #38bdf8 0%, #6366f1 50%, #f472b6 100%)',
  aboutme: 'linear-gradient(90deg, #34d399 0%, #22d3ee 50%, #c084fc 100%)',
  projects: 'linear-gradient(90deg, #60a5fa 0%, #4ade80 50%, #a78bfa 100%)',
  skills: 'linear-gradient(90deg, #f97316 0%, #ec4899 50%, #3b82f6 100%)',
  resume: 'linear-gradient(90deg, #22d3ee 0%, #818cf8 50%, #38bdf8 100%)',
  experience: 'linear-gradient(90deg, #f472b6 0%, #60a5fa 50%, #2dd4bf 100%)',
  contact: 'linear-gradient(90deg, #6366f1 0%, #f472b6 50%, #38bdf8 100%)',
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const { isDarkMode, toggleTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationOrigin, setAnimationOrigin] = useState({ x: 0, y: 0 });
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.5 }
    );

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observerRef.current?.observe(element);
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const getGradientStyle = (progress: number) => {
    const darkColor = 'rgba(24, 24, 27, 1)';
    const lightColor = 'rgba(255, 255, 255, 1)';
    const transparentColor = 'rgba(0, 0, 0, 0)';

    const fromColor = isDarkMode ? lightColor : darkColor;

    return `radial-gradient(circle at ${animationOrigin.x}px ${animationOrigin.y}px,
      ${fromColor} 0%,
      ${fromColor} ${progress * 100}%,
      ${transparentColor} ${progress * 100}%,
      ${transparentColor} 100%)`;
  };

  const currentSection = auroraLayers[activeSection] ? activeSection : 'home';
  const navItems = sections.map((section) => ({ name: section.title, link: `#${section.id}` }));

  return (
    <>
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            key="theme-overlay"
            initial={{ background: getGradientStyle(0) }}
            animate={{ background: getGradientStyle(1) }}
            exit={{ background: getGradientStyle(0) }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
            onAnimationComplete={() => setIsAnimating(false)}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 9999,
            }}
          />
        )}
      </AnimatePresence>
      <div className={cn('relative min-h-screen overflow-x-hidden', isDarkMode ? 'bg-zinc-950 text-white' : 'bg-zinc-50 text-zinc-900')}>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-base`}
            className="aurora-stage"
            style={{ backgroundImage: auroraLayers[currentSection].base }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentSection}-overlay`}
            className="aurora-stage-overlay"
            style={{ background: auroraLayers[currentSection].overlay }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
          />
        </AnimatePresence>

        <div className="fixed top-6 right-6 z-40">
          <ThemeSwitch
            isDarkMode={isDarkMode}
            toggleTheme={toggleTheme}
            setIsAnimating={setIsAnimating}
            setAnimationOrigin={setAnimationOrigin}
          />
        </div>

        <Navbar>
          <NavBody>
            <NavbarLogo />
            <NavItems items={navItems} activeLink={currentSection} />
            <div className="flex items-center gap-3">
              <NavbarButton variant="secondary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
                Projects
              </NavbarButton>
              <NavbarButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Let&apos;s talk
              </NavbarButton>
            </div>
          </NavBody>

          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo />
              <MobileNavToggle isOpen={isMobileMenuOpen} onClick={() => setIsMobileMenuOpen((prev) => !prev)} />
            </MobileNavHeader>
            <MobileNavMenu isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)}>
              {navItems.map((item) => (
                <a
                  key={item.link}
                  href={item.link}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    const id = item.link.replace('#', '');
                    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative text-sm font-semibold uppercase tracking-[0.3em] text-zinc-600 dark:text-zinc-200"
                >
                  {item.name}
                </a>
              ))}
              <div className="flex w-full flex-col gap-3 pt-2">
                <NavbarButton
                  variant="secondary"
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Projects
                </NavbarButton>
                <NavbarButton
                  className="w-full"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Let&apos;s talk
                </NavbarButton>
              </div>
            </MobileNavMenu>
          </MobileNav>
        </Navbar>

        <div className="relative z-10 flex flex-col">
          <section id="home" className="flex min-h-screen flex-col items-center justify-center px-6 pt-32">
            <div className="flex flex-col items-center gap-12 text-center md:flex-row md:text-left">
              <div className="flex flex-col items-center gap-6 md:items-start">
                <div className="text-5xl font-mono font-bold tracking-tight md:text-6xl lg:text-7xl">
                  <span
                    className="aurora-text block bg-clip-text text-transparent drop-shadow-[0_10px_40px_rgba(15,23,42,0.35)]"
                    style={{ backgroundImage: textAuroras[currentSection] || textAuroras.home }}
                  >
                    LAKSHANAND SUGUMAR
                  </span>
                </div>
                <div className="font-mono text-3xl md:text-4xl lg:text-5xl text-white/90">
                  <TypewriterEffect
                    words={phrases.map((phrase) => phrase.text)}
                    className="text-2xl font-bold md:text-4xl"
                    cursorClassName="bg-white"
                  />
                </div>
              </div>
              <div className="flex justify-center md:justify-end">
                <div className="w-40 drop-shadow-2xl md:w-56">
                  <BitmojiAnimation />
                </div>
              </div>
            </div>
          </section>

          {sections
            .filter((section) => section.id !== 'home')
            .map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="relative flex min-h-screen items-center justify-center"
              >
                <div className="w-full">
                  {section.id === 'aboutme' && <AboutMe />}
                  {section.id === 'projects' && <Project />}
                  {section.id === 'skills' && <Skills />}
                  {section.id === 'resume' && <Resume />}
                  {section.id === 'experience' && <Experience />}
                  {section.id === 'contact' && <Contact />}
                </div>
              </section>
            ))}
        </div>
      </div>
    </>
  );
}
