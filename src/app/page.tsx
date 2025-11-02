'use client';
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import BitmojiAnimation from './components/ui/front-face';
import { TypewriterEffect } from "@/components/ui/typewriter-effect";
import Bar from './components/ui/Bar';
import Coms from './components/ui/coms';
import ThemeSwitch from '@/components/ui/ThemeSwitch';
import AboutMe from './components/main/Aboutme';
import { useTheme } from '@/contexts/ThemeContext';
import Skills from './components/main/Skills';
import Resume from './components/main/Resume';
import Project from './components/main/Project';
import Experience from './components/main/Experience';
import { cn } from '@/lib/utils';

// const AnimatedThemeSwitch = motion(ThemeSwitch);

const switchVariants = {
  light: { x: 0 },
  dark: { x: 28 },
};

const phrases = [
  { text: "WEBSITE DEVELOPER" },
  { text: "AUTOMATION ENGINEER" },
  { text: "ASU SOPHOMORE" },
  { text: "ROBOTICS ENTHUSIAST" },
];

const sections = [
  { id: 'home', title: 'Home' },
  { id: 'aboutme', title: 'About' },
  { id: 'projects', title: 'Projects' },
  { id: 'skills', title: 'Skills' },
  { id: 'resume', title: 'Resume' },
  { id: 'experience', title: 'Experience' },
];

const auroraBackdrops: Record<string, string> = {
  aboutme:
    'linear-gradient(135deg, rgba(16, 185, 129, 0.35) 0%, rgba(56, 189, 248, 0.35) 45%, rgba(99, 102, 241, 0.4) 100%)',
  projects:
    'linear-gradient(135deg, rgba(59, 130, 246, 0.35) 0%, rgba(190, 242, 100, 0.35) 50%, rgba(129, 140, 248, 0.4) 100%)',
  skills:
    'linear-gradient(135deg, rgba(249, 115, 22, 0.35) 0%, rgba(236, 72, 153, 0.35) 50%, rgba(59, 130, 246, 0.4) 100%)',
  resume:
    'linear-gradient(135deg, rgba(34, 211, 238, 0.35) 0%, rgba(165, 180, 252, 0.35) 50%, rgba(59, 130, 246, 0.4) 100%)',
  experience:
    'linear-gradient(135deg, rgba(249, 168, 212, 0.35) 0%, rgba(96, 165, 250, 0.35) 45%, rgba(45, 212, 191, 0.4) 100%)',
};

const auroraOverlays: Record<string, string> = {
  aboutme:
    'radial-gradient(circle at 20% 20%, rgba(125, 211, 252, 0.25), transparent 55%), radial-gradient(circle at 80% 30%, rgba(196, 181, 253, 0.25), transparent 60%)',
  projects:
    'radial-gradient(circle at 15% 25%, rgba(110, 231, 183, 0.25), transparent 60%), radial-gradient(circle at 70% 80%, rgba(147, 197, 253, 0.25), transparent 55%)',
  skills:
    'radial-gradient(circle at 25% 75%, rgba(253, 186, 116, 0.25), transparent 60%), radial-gradient(circle at 85% 30%, rgba(244, 114, 182, 0.25), transparent 55%)',
  resume:
    'radial-gradient(circle at 35% 30%, rgba(165, 180, 252, 0.25), transparent 65%), radial-gradient(circle at 70% 70%, rgba(45, 212, 191, 0.25), transparent 60%)',
  experience:
    'radial-gradient(circle at 20% 70%, rgba(244, 114, 182, 0.25), transparent 60%), radial-gradient(circle at 75% 25%, rgba(165, 180, 252, 0.25), transparent 55%)',
};

export default function Home() {
  const [activeSection, setActiveSection] = useState('');
  const { isDarkMode, toggleTheme } = useTheme();
  const [isAnimating, setIsAnimating] = useState(false);
  const [animationOrigin, setAnimationOrigin] = useState({ x: 0, y: 0 });
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const handleIntersection = (entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveSection(entry.target.id);
      }
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);

    observerRef.current = new IntersectionObserver(handleIntersection, { threshold: 0.5 });

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observerRef.current?.observe(element);
    });

    return () => {
      window.removeEventListener('scroll', toggleVisibility);
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const getAnimationRadius = () => {
    const maxDimension = Math.max(window.innerWidth, window.innerHeight);
    return Math.sqrt(2) * maxDimension; // Diagonal of the screen
  };

  const getGradientStyle = (progress: number) => {
    const darkColor = 'rgba(24, 24, 27, 1)'; // Dark theme color
    const lightColor = 'rgba(255, 255, 255, 1)'; // Light theme color
    const transparentColor = 'rgba(0, 0, 0, 0)';
    
    const fromColor = isDarkMode ? lightColor : darkColor;
    const toColor = isDarkMode ? darkColor : lightColor;

    return `radial-gradient(circle at ${animationOrigin.x}px ${animationOrigin.y}px, 
      ${fromColor} 0%, 
      ${fromColor} ${progress * 100}%, 
      ${transparentColor} ${progress * 100}%, 
      ${transparentColor} 100%)`;
  };

  return (
    <>
      <AnimatePresence>
        {isAnimating && (
          <motion.div
            key="theme-overlay"
            initial={{ background: getGradientStyle(0) }}
            animate={{ background: getGradientStyle(1) }}
            exit={{ background: getGradientStyle(0) }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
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
      <div className={`min-h-screen flex flex-col ${isDarkMode ? 'bg-zinc-900 text-white' : 'bg-white text-black'}`}>
        {/* Theme Switch at the top */}
        <div className="fixed top-4 left-4 z-30">
          <ThemeSwitch 
            isDarkMode={isDarkMode} 
            toggleTheme={toggleTheme} 
            setIsAnimating={setIsAnimating}
            setAnimationOrigin={setAnimationOrigin}
          />
        </div>

        {/* Scrollable Content */}
        <div className="relative z-10">
          {/* Home Section */}
          <section id="home" className="min-h-screen flex flex-col items-center justify-center p-24">
            <div className="flex flex-col justify-center items-center mb-10 md:flex-row">
              <div className="mb-4 md:mb-0 md:mr-4 home-left flex flex-col justify-center space-y-5 in-view">
                <div className='text-6xl md:text-7xl lg:text-8xl font-bold font-mono text-translucent text-center md:text-left'>
                  <span
                    className={cn(
                      'tracking-tight drop-shadow-xl transition-colors duration-500',
                      isDarkMode ? 'text-white' : 'text-zinc-900'
                    )}
                  >
                    LAKSHANAND SUGUMAR
                  </span>
                </div>
                <div className='font-mono text-5xl md:text-6xl lg:text-7xl'>
                  <TypewriterEffect
                    words={phrases.map(phrase => phrase.text)}
                    className="text-4xl font-bold"
                    cursorClassName="bg-red-500"
                  />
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
                className="relative min-h-screen flex items-center justify-center overflow-hidden"
              >
                <div
                  className="aurora-backdrop"
                  style={{ backgroundImage: auroraBackdrops[section.id] ?? auroraBackdrops.aboutme }}
                />
                <div
                  className="aurora-overlay"
                  style={{ background: auroraOverlays[section.id] ?? auroraOverlays.aboutme }}
                />
                <div className="relative z-10 flex w-full items-center justify-center px-6 py-16">
                  {section.id === 'aboutme' && <AboutMe />}
                  {section.id === 'projects' && <Project />}
                  {section.id === 'skills' && <Skills />}
                  {section.id === 'resume' && <Resume />}
                  {section.id === 'experience' && <Experience />}
                </div>
              </section>
            ))}
        </div>

        {/* Navigation Bar at the bottom */}
        <div className={`fixed bottom-0 left-0 right-0 mb-4 font-mono text-xl z-20 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className='flex justify-center items-center'>
            <Bar />   
          </div>
        </div>

        {/* Coms component at the bottom-right */}
        <div className='fixed right-0 bottom-0 flex flex-col items-center mr-4 mb-4 space-y-4 z-20'>
          <Coms />
        </div>
        
      </div>
    </>
    
  );
}
