import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { Sparkles, Code2 } from 'lucide-react';

interface TechItem {
  name: string;
  category: string;
  context: string;
  color: string;
}

const TECH_ITEMS: TechItem[] = [
  // Row 1 (16 items)
  { name: "C", category: "Language", context: "Low-Level Systems & Embedded C", color: "#00599C" },
  { name: "C++", category: "Language", context: "High Performance & Algorithms", color: "#00599C" },
  { name: "Python", category: "Language", context: "AI, Data Science & Scripting", color: "#3776AB" },
  { name: "JavaScript", category: "Language", context: "Interactive Web & Async Logic", color: "#F7DF1E" },
  { name: "TypeScript", category: "Language", context: "Type-Safe Scalable Codebases", color: "#3178C6" },
  { name: "Algorithms & DS", category: "Skills", context: "Data Structures & Runtime Optimization", color: "#EC4899" },
  { name: "System Design", category: "Skills", context: "Distributed & Scalable Software Systems", color: "#3B82F6" },
  { name: "HTML5 / CSS3", category: "Frontend", context: "Semantic Markup & Modern Styling", color: "#E34F26" },
  { name: "React", category: "Frontend", context: "Modern UI Component Systems", color: "#61DAFB" },
  { name: "Tailwind CSS", category: "Frontend", context: "Utility-First Responsive Styling", color: "#06B6D4" },
  { name: "Three.js", category: "Frontend", context: "3D WebGL Graphics & Canvas Scenes", color: "#999999" },
  { name: "Node.js", category: "Backend", context: "RESTful APIs & Event Server", color: "#339933" },
  { name: "Express.js", category: "Backend", context: "Web Servers & Middleware Architecture", color: "#606060" },
  { name: "TensorFlow", category: "AI & ML", context: "Neural Networks & Deep Learning", color: "#FF6F00" },
  { name: "PyTorch", category: "AI & ML", context: "Tensor Compute & Model Training", color: "#EE4C2C" },
  { name: "Keras", category: "AI & ML", context: "High-Level Neural Network API", color: "#D00000" },

  // Row 2 (15 items)
  { name: "Software Engineering", category: "Skills", context: "Agile Development, Clean Code & Patterns", color: "#8B5CF6" },
  { name: "Problem Solving", category: "Skills", context: "Analytical Debugging & Optimization", color: "#10B981" },
  { name: "Pandas", category: "Data Science", context: "Data Wrangling & Dataframes", color: "#150458" },
  { name: "NumPy", category: "Data Science", context: "Numerical Arrays & Math", color: "#013243" },
  { name: "Matplotlib", category: "Data Science", context: "Scientific Data Visualization", color: "#11557C" },
  { name: "AWS", category: "Cloud", context: "Cloud Infrastructure & S3/EC2", color: "#FF9900" },
  { name: "Firebase", category: "Backend", context: "Realtime NoSQL & Auth Services", color: "#FFCA28" },
  { name: "MongoDB", category: "Database", context: "Document Database & Aggregations", color: "#47A248" },
  { name: "MySQL", category: "Database", context: "Relational Tables & SQL Queries", color: "#00758F" },
  { name: "Supabase", category: "Database", context: "PostgreSQL & Open Source Firebase", color: "#3ECF8E" },
  { name: "Docker", category: "DevOps", context: "Containerization & Microservices", color: "#2496ED" },
  { name: "Git", category: "DevOps", context: "Version Control & Branching", color: "#F05032" },
  { name: "Figma", category: "Design", context: "UI/UX Prototyping & Layouts", color: "#F24E1E" },
  { name: "Unity", category: "Game Dev", context: "3D Physics & Game Engines", color: "#808080" },
  { name: "Flutter", category: "Mobile", context: "Cross-Platform Mobile Apps", color: "#02569B" }
];

const CATEGORIES = ["ALL", "Skills", "Language", "Frontend", "Backend", "AI & ML", "Data Science", "Database", "Cloud", "DevOps", "Game Dev", "Mobile", "Design"];

export const MarqueeSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const halfIndex = Math.ceil(TECH_ITEMS.length / 2);
  const row1 = TECH_ITEMS.slice(0, halfIndex);
  const row2 = TECH_ITEMS.slice(halfIndex);

  // Duplicated items for seamless marquee loop
  const quadrupledRow1 = [...row1, ...row1, ...row1, ...row1];
  const quadrupledRow2 = [...row2, ...row2, ...row2, ...row2];

  const isHoveredRef = useRef(false);
  const scrollSpeedRef = useRef(0);
  const lastScrollY = useRef(0);
  const scrollTimeout = useRef<number | null>(null);

  // Direct transform translation trackers (0 React re-renders during 60fps loop)
  const posRightRef = useRef(-2600);
  const posLeftRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const delta = Math.abs(currentScrollY - lastScrollY.current);
      lastScrollY.current = currentScrollY;

      scrollSpeedRef.current = Math.min(delta * 0.12, 8);

      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
      scrollTimeout.current = window.setTimeout(() => {
        scrollSpeedRef.current = 0;
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) clearTimeout(scrollTimeout.current);
    };
  }, []);

  useEffect(() => {
    let animId: number;
    let isVisible = true;

    // IntersectionObserver to pause loop when section is offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '200px' }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    const animate = () => {
      if (isVisible) {
        const baseSpeed = isHoveredRef.current ? 0.3 : 0.85 + scrollSpeedRef.current;

        posRightRef.current += baseSpeed;
        if (posRightRef.current >= 0) posRightRef.current = -2600;

        posLeftRef.current -= baseSpeed;
        if (posLeftRef.current <= -2600) posLeftRef.current = 0;

        if (row1Ref.current) {
          row1Ref.current.style.transform = `translate3d(${posRightRef.current}px, 0, 0)`;
        }
        if (row2Ref.current) {
          row2Ref.current.style.transform = `translate3d(${posLeftRef.current}px, 0, 0)`;
        }
      }

      animId = requestAnimationFrame(animate);
    };

    animId = requestAnimationFrame(animate);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="w-full py-16 sm:py-24 overflow-hidden relative z-20 select-none transition-colors duration-500 bg-[var(--bg-primary)]"
    >
      {/* Section Header */}
      <div className="max-w-6xl mx-auto px-6 text-center mb-10 sm:mb-14">
        <FadeIn delay={0} y={30}>
          <h2
            className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 6rem)' }}
          >
            Skills & Stack
          </h2>
          <p className="text-xs sm:text-sm md:text-base max-w-xl mx-auto uppercase tracking-widest font-bold text-[var(--text-muted)]">
            Interactive Technology Stack & Domain Proficiency
          </p>
        </FadeIn>

        {/* Animated Filter Category Pills */}
        <FadeIn delay={0.2} y={20} className="flex flex-wrap justify-center gap-2 sm:gap-2.5 mt-8">
          {CATEGORIES.map((cat, idx) => {
            const isSelected = selectedCategory === cat;
            return (
              <motion.button
                key={idx}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-full transition-all duration-300 border ${isSelected
                  ? 'bg-gradient-to-r from-[#B600A8] to-[#7621B0] text-white border-purple-500 shadow-[0_4px_15px_rgba(182,0,168,0.4)] [html.light-theme_&]:from-[#4338CA] [html.light-theme_&]:to-[#4338CA] [html.light-theme_&]:border-[#4338CA] [html.light-theme_&]:shadow-[0_4px_15px_rgba(67,56,202,0.35)]'
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-purple-500/50 hover:text-white [html.light-theme_&]:hover:border-[#4338CA] [html.light-theme_&]:hover:text-slate-900'
                  }`}
              >
                {cat}
              </motion.button>
            );
          })}
        </FadeIn>
      </div>

      {/* Container holding both infinite rows */}
      <div className="flex flex-col gap-4 md:gap-6 w-full">
        {/* ROW 1: Moves RIGHT */}
        <div
          ref={row1Ref}
          className="flex gap-4 md:gap-6 flex-nowrap py-2"
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; }}
          style={{
            transform: `translate3d(${posRightRef.current}px, 0, 0)`,
            willChange: 'transform'
          }}
        >
          {quadrupledRow1.map((item, idx) => {
            const isMatched = selectedCategory === "ALL" || item.category.toLowerCase().includes(selectedCategory.toLowerCase());
            return (
              <motion.div
                key={`row1-${idx}`}
                whileHover={{
                  scale: 1.08,
                  rotateY: 12,
                  rotateX: -6,
                  y: -10,
                  zIndex: 50,
                  transition: { type: 'spring', stiffness: 350, damping: 15 }
                }}
                className={`shrink-0 transition-all duration-300 rounded-2xl p-6 w-[280px] h-[180px] sm:w-[340px] sm:h-[210px] md:w-[380px] md:h-[230px] flex flex-col justify-between border shadow-xl cursor-pointer relative overflow-hidden bg-[var(--bg-card)] border-[var(--border-card)] ${isMatched ? 'opacity-100 scale-100' : 'opacity-30 scale-95 grayscale'
                  }`}
                style={{
                  perspective: 1000,
                  boxShadow: `0 10px 30px rgba(0,0,0,0.4), inset 0 0 0 1px ${item.color}44`
                }}
              >
                {/* Accent Background Glow */}
                <div
                  className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full opacity-20 pointer-events-none blur-2xl"
                  style={{ backgroundColor: item.color }}
                />

                {/* Top Category Pill & Icon */}
                <div className="flex justify-between items-center relative z-10">
                  <span
                    className="text-[10px] sm:text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full border"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}18`,
                      borderColor: `${item.color}44`
                    }}
                  >
                    {item.category}
                  </span>
                  <Sparkles className="w-4 h-4 opacity-50" style={{ color: item.color }} />
                </div>

                {/* Tech Title & Context */}
                <div className="relative z-10 my-auto">
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[var(--text-primary)]">
                    {item.name}
                  </h3>
                  <div className="w-10 h-1 rounded-full my-2" style={{ backgroundColor: item.color }} />
                  <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2 text-[var(--text-muted)]">
                    {item.context}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ROW 2: Moves LEFT */}
        <div
          ref={row2Ref}
          className="flex gap-4 md:gap-6 flex-nowrap py-2"
          onMouseEnter={() => { isHoveredRef.current = true; }}
          onMouseLeave={() => { isHoveredRef.current = false; }}
          style={{
            transform: `translate3d(${posLeftRef.current}px, 0, 0)`,
            willChange: 'transform'
          }}
        >
          {quadrupledRow2.map((item, idx) => {
            const isMatched = selectedCategory === "ALL" || item.category.toLowerCase().includes(selectedCategory.toLowerCase());
            return (
              <motion.div
                key={`row2-${idx}`}
                whileHover={{
                  scale: 1.08,
                  rotateY: -12,
                  rotateX: -6,
                  y: -10,
                  zIndex: 50,
                  transition: { type: 'spring', stiffness: 350, damping: 15 }
                }}
                className={`shrink-0 transition-all duration-300 rounded-2xl p-6 w-[280px] h-[180px] sm:w-[340px] sm:h-[210px] md:w-[380px] md:h-[230px] flex flex-col justify-between border shadow-xl cursor-pointer relative overflow-hidden bg-[var(--bg-card)] border-[var(--border-card)] ${isMatched ? 'opacity-100 scale-100' : 'opacity-30 scale-95 grayscale'
                  }`}
                style={{
                  perspective: 1000,
                  boxShadow: `0 10px 30px rgba(0,0,0,0.4), inset 0 0 0 1px ${item.color}44`
                }}
              >
                {/* Accent Background Glow */}
                <div
                  className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full opacity-20 pointer-events-none blur-2xl"
                  style={{ backgroundColor: item.color }}
                />

                {/* Top Category Pill & Icon */}
                <div className="flex justify-between items-center relative z-10">
                  <span
                    className="text-[10px] sm:text-xs font-black tracking-widest uppercase px-3 py-1 rounded-full border"
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}18`,
                      borderColor: `${item.color}44`
                    }}
                  >
                    {item.category}
                  </span>
                  <Code2 className="w-4 h-4 opacity-50" style={{ color: item.color }} />
                </div>

                {/* Tech Title & Context */}
                <div className="relative z-10 my-auto">
                  <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[var(--text-primary)]">
                    {item.name}
                  </h3>
                  <div className="w-10 h-1 rounded-full my-2" style={{ backgroundColor: item.color }} />
                  <p className="text-xs sm:text-sm font-semibold leading-snug line-clamp-2 text-[var(--text-muted)]">
                    {item.context}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
