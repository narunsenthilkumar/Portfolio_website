import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Linkedin, Github, Twitter, Youtube, Mail } from 'lucide-react';
import { FadeIn } from './FadeIn';
import Spline from '@splinetool/react-spline';

const SOCIAL_LINKS = [
  { icon: <Linkedin className="w-5 h-5 sm:w-6 sm:h-6" />, url: "https://www.linkedin.com/in/narunjs23" },
  { icon: <Github className="w-5 h-5 sm:w-6 sm:h-6" />, url: "https://github.com/narunsenthilkumar" },
  { icon: <Twitter className="w-5 h-5 sm:w-6 sm:h-6" />, url: "https://x.com/narun4639" },
  { icon: <Youtube className="w-5 h-5 sm:w-6 sm:h-6" />, url: "https://youtube.com/@tech_shark-w4y" },
  { icon: <Mail className="w-5 h-5 sm:w-6 sm:h-6" />, url: "mailto:narunsenthilkumar20@gmail.com" },
];

const DESCRIPTION_TEXT = "a developer and creator driven by building intelligent automation and interactive digital experiences";
const WORDS = DESCRIPTION_TEXT.split(" ");
const HIGHLIGHT_WORDS = ['developer', 'creator', 'intelligent', 'automation', 'interactive', 'digital', 'experiences'];

// Staggered 3D word entrance configurations
const textContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.2
    }
  }
};

const wordVariants = {
  hidden: { opacity: 0, y: 18, rotateX: -35, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    transition: {
      type: "spring" as const,
      damping: 14,
      stiffness: 120
    }
  }
};

// ─── Hero Section Component ──────────────────────────────────────────────────
export const HeroSection: React.FC = memo(() => {
  return (
    <section className="relative h-[100dvh] min-h-[540px] sm:min-h-[620px] flex flex-col justify-between overflow-x-clip select-none transition-colors duration-500 bg-[var(--bg-primary)]">
      {/* HERO HEADING */}
      <div className="relative w-full flex-grow flex items-start justify-center pt-24 xs:pt-28 sm:pt-14 md:pt-16 overflow-hidden z-20 pointer-events-none px-2">
        <div className="w-full text-center overflow-hidden">
          <FadeIn
            delay={0.15}
            y={20}
            as="h1"
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full pointer-events-none"
            style={{ fontSize: 'clamp(2rem, 11.5vw, 14.5rem)' }}
          >
            Hi, i&apos;m narun
          </FadeIn>
        </div>
      </div>

      {/* 3D SPLINE ROBOT ANIMATION & LIGHT THEME GROUND SHADOW */}
      <div className="absolute inset-0 w-full h-full z-10 pointer-events-auto flex items-center justify-center overflow-hidden transition-all duration-500 bg-[var(--bg-primary)]">
        <div className="w-full h-full transform translate-x-0 translate-y-2 sm:translate-x-8 sm:translate-y-8 md:translate-x-14 md:translate-y-12 transition-all duration-500 relative">
          <Spline
            scene="https://prod.spline.design/0oDupUjeZGI8zBxt/scene.splinecode"
            className="w-full h-full"
          />

          {/* Dynamic Ground Shadow strictly synchronized with Robot movements in Light Mode (Kept mounted for 0 animation reset) */}
          <div className="absolute bottom-[12%] right-[10%] sm:right-[16%] w-[200px] xs:w-[260px] sm:w-[420px] md:w-[500px] h-[35px] sm:h-[70px] pointer-events-none z-15 flex items-center justify-center transition-opacity duration-300 opacity-0 [html.light-theme_&]:opacity-100">
            <motion.div
              animate={{
                scaleX: [0.82, 1.18, 0.82],
                scaleY: [0.82, 1.12, 0.82],
                x: [0, 8, -6, 0],
                y: [0, -4, 4, 0],
                opacity: [0.35, 0.6, 0.35],
              }}
              transition={{
                duration: 3.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-full h-full rounded-[50%] bg-slate-900/40 blur-[20px] sm:blur-[26px] shadow-[0_0_55px_rgba(15,23,42,0.5)]"
            />
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="w-full flex flex-row items-end justify-between px-3 xs:px-5 sm:px-8 md:px-10 pb-5 sm:pb-8 md:pb-10 z-40 gap-2 xs:gap-4">
        {/* Animated Left description inside prominent high-contrast backdrop card in both themes */}
        <motion.div
          variants={textContainerVariants}
          initial="hidden"
          animate="visible"
          className="shrink sm:shrink-0 text-left rounded-xl sm:rounded-2xl transition-all duration-300 relative z-40 backdrop-blur-md p-3 xs:p-4 sm:p-5 border sm:border-2 bg-[var(--hero-card-bg)] border-[var(--hero-card-border)] shadow-[var(--hero-card-shadow)]"
          style={{ perspective: 1000 }}
        >
          <p
            className="uppercase tracking-wide leading-snug max-w-[130px] xs:max-w-[170px] sm:max-w-[220px] md:max-w-[260px] flex flex-wrap gap-x-1 sm:gap-x-2 gap-y-0.5 font-black text-[var(--hero-card-text)]"
            style={{ fontSize: 'clamp(0.625rem, 1.3vw, 1.4rem)' }}
          >
            {WORDS.map((word, idx) => {
              const isHighlighted = HIGHLIGHT_WORDS.includes(word.toLowerCase().replace(/[^a-z]/g, ''));
              return (
                <motion.span
                  key={idx}
                  variants={wordVariants}
                  whileHover={{ scale: 1.12, y: -3 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className={`inline-block cursor-pointer transition-colors duration-200 ${isHighlighted
                    ? 'font-black text-cyan-300 [html.light-theme_&]:text-indigo-700 underline decoration-cyan-400 [html.light-theme_&]:decoration-indigo-600 underline-offset-4'
                    : 'font-black text-white [html.light-theme_&]:text-slate-950'
                    }`}
                >
                  {word}
                </motion.span>
              );
            })}
          </p>
        </motion.div>

        {/* Right Contact + Socials */}
        <div className="flex flex-col items-end gap-2.5 xs:gap-3.5 sm:gap-6 relative z-40 shrink-0">
          {/* Social Links Row */}
          <FadeIn delay={0.4} y={20} className="flex gap-2 xs:gap-3 sm:gap-4 p-2 sm:p-2.5 rounded-full transition-all duration-300 backdrop-blur-md sm:border-2 bg-[var(--hero-social-bg)] border-[var(--hero-social-border)]">
            {SOCIAL_LINKS.map((link, idx) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-200 text-white font-bold hover:text-cyan-400 [html.light-theme_&]:text-slate-950 [html.light-theme_&]:hover:text-indigo-700 [html.light-theme_&]:font-black"
              >
                {link.icon}
              </a>
            ))}
          </FadeIn>

          <FadeIn delay={0.5} y={20}>
            <a
              href="/resume.pdf"
              download="Narun_JS_Resume.pdf"
              className="inline-block rounded-full text-white font-bold uppercase tracking-widest transition-transform duration-200 hover:scale-105 active:scale-95 text-center"
              style={{
                background: 'var(--accent-btn-gradient)',
                boxShadow: 'var(--accent-btn-shadow)',
                outline: 'var(--accent-btn-outline)',
                outlineOffset: '-3px'
              }}
            >
              <span className="block px-4 py-2 text-[9px] xs:px-6 xs:py-2.5 xs:text-[10px] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base font-bold whitespace-nowrap">
                Download CV
              </span>
            </a>
          </FadeIn>
        </div>
      </div>
    </section>
  );
});
