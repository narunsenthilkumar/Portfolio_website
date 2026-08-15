import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { Cpu, Terminal, Cloud, Sparkles } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);

  // High-performance MotionValues for 0-rerender mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 120 };
  const smoothX = useSpring(rawMouseX, springConfig);
  const smoothY = useSpring(rawMouseY, springConfig);

  const icon1X = useTransform(smoothX, (v) => v * 1.5);
  const icon1Y = useTransform(smoothY, (v) => v * 1.5);

  const icon2X = useTransform(smoothX, (v) => -v * 1.2);
  const icon2Y = useTransform(smoothY, (v) => -v * 1.2);

  const icon3X = useTransform(smoothX, (v) => -v * 1.5);
  const icon3Y = useTransform(smoothY, (v) => v * 1.5);

  const icon4X = useTransform(smoothX, (v) => v * 1.2);
  const icon4Y = useTransform(smoothY, (v) => -v * 1.2);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / 25;
    const y = (e.clientY - rect.top - rect.height / 2) / 25;
    rawMouseX.set(x);
    rawMouseY.set(y);
  };

  const highlights = [
    { icon: <Terminal className="w-6 h-6 text-indigo-500" />, title: "Full Stack & Web Architecture", desc: "Building scalable frontend & backend web systems" },
    { icon: <Cpu className="w-6 h-6 text-purple-500" />, title: "AI & Machine Learning", desc: "Predictive analytics, data wrangling & model pipelines" },
    { icon: <Cloud className="w-6 h-6 text-cyan-500" />, title: "Cloud & Automation", desc: "Automated deployment, DevOps & RESTful microservices" },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 xs:px-6 sm:px-8 md:px-12 py-16 sm:py-24 md:py-32 overflow-hidden select-none transition-colors duration-500 bg-[var(--bg-primary)]"
    >
      {/* DECORATIVE 3D FLOATING CORNER ICONS WITH PARALLAX */}
      <motion.div
        style={{ x: icon1X, y: icon1Y }}
        className="absolute top-[3%] sm:top-[5%] left-[2%] sm:left-[4%] z-10 pointer-events-none opacity-40 sm:opacity-75 md:opacity-100 transition-opacity duration-300"
      >
        <img
          src="/ai_automation_icon.png"
          alt="AI & Automation Icon"
          className="w-[70px] xs:w-[90px] sm:w-[140px] md:w-[180px] lg:w-[220px] object-contain drop-shadow-[0_15px_30px_rgba(181,1,167,0.2)] animate-pulse"
          style={{ animationDuration: '4s' }}
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        style={{ x: icon2X, y: icon2Y }}
        className="absolute bottom-[4%] sm:bottom-[8%] left-[2%] sm:left-[5%] z-10 pointer-events-none opacity-40 sm:opacity-75 md:opacity-100 transition-opacity duration-300"
      >
        <img
          src="/code_data_icon.png"
          alt="Code & Data Icon"
          className="w-[60px] xs:w-[80px] sm:w-[120px] md:w-[150px] lg:w-[190px] object-contain drop-shadow-[0_15px_30px_rgba(62,207,142,0.2)] animate-bounce"
          style={{ animationDuration: '6s' }}
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        style={{ x: icon3X, y: icon3Y }}
        className="absolute top-[3%] sm:top-[5%] right-[2%] sm:right-[4%] z-10 pointer-events-none opacity-40 sm:opacity-75 md:opacity-100 transition-opacity duration-300"
      >
        <img
          src="/cloud_deploy_icon.png"
          alt="Cloud & Deploy Icon"
          className="w-[70px] xs:w-[90px] sm:w-[140px] md:w-[180px] lg:w-[220px] object-contain drop-shadow-[0_15px_30px_rgba(2,86,155,0.2)] animate-pulse"
          style={{ animationDuration: '5s' }}
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <motion.div
        style={{ x: icon4X, y: icon4Y }}
        className="absolute bottom-[4%] sm:bottom-[8%] right-[2%] sm:right-[5%] z-10 pointer-events-none opacity-40 sm:opacity-75 md:opacity-100 transition-opacity duration-300"
      >
        <img
          src="/game_dev_icon.png"
          alt="Game Dev Icon"
          className="w-[75px] xs:w-[95px] sm:w-[150px] md:w-[190px] lg:w-[230px] object-contain drop-shadow-[0_15px_30px_rgba(240,80,50,0.2)] animate-bounce"
          style={{ animationDuration: '7s' }}
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      {/* CONTENT INNER CONTAINER */}
      <div className="relative z-20 flex flex-col items-center text-center max-w-5xl w-full">
        {/* About Me Heading */}
        <FadeIn delay={0} y={40} rotateX={20} className="mb-6 sm:mb-10">
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-[2.75rem] xs:text-[3.75rem] sm:text-[6rem] md:text-[8rem] lg:text-[10rem]"
          >
            About me
          </h2>
        </FadeIn>

        {/* Scroll Reveal Description */}
        <div className="mb-10 sm:mb-14 px-2 sm:px-6">
          <AnimatedText
            text="Hey there! I’m a Computer Science Engineer driven by the thrill of optimization and the art of digital creation. Half of my brain is dedicated to analytical problem-solving, algorithms, and system architectures; the other half is obsessed with building high-performance web applications, intelligent automation, and interactive experiences."
            className="font-semibold leading-relaxed max-w-[680px] mx-auto text-sm xs:text-base sm:text-lg md:text-xl lg:text-2xl text-[var(--text-primary)]"
          />
        </div>

        {/* 3D Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 w-full mb-12 sm:mb-16 px-1 sm:px-4">
          {highlights.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{
                scale: 1.04,
                rotateY: 6,
                rotateX: -3,
                y: -5,
                transition: { type: 'spring', stiffness: 280, damping: 24 }
              }}
              className="p-5 sm:p-7 rounded-2xl sm:rounded-3xl border text-left flex flex-col justify-between shadow-xl backdrop-blur-xl relative overflow-hidden group cursor-pointer transition-all duration-300 bg-[var(--bg-card)]/80 border-[var(--border-card)] hover:border-cyan-400/50 [html.light-theme_&]:hover:border-indigo-600/50 shadow-black/40 [html.light-theme_&]:shadow-slate-200/50"
              style={{ perspective: 1000 }}
            >
              <div className="flex justify-between items-center mb-3 sm:mb-4">
                <div className="p-2.5 sm:p-3 rounded-xl sm:rounded-2xl border bg-[var(--bg-secondary)] border-[var(--border-subtle)]">
                  {item.icon}
                </div>
                <Sparkles className="w-4 h-4 opacity-40 group-hover:opacity-100 transition-opacity text-cyan-400 [html.light-theme_&]:text-indigo-600" />
              </div>

              <div>
                <h3 className="text-sm sm:text-base md:text-lg font-black uppercase tracking-tight mb-1 text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm font-semibold leading-relaxed text-[var(--text-muted)]">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Button */}
        <FadeIn delay={0.15} y={20}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  );
};
