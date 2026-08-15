import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'framer-motion';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Education', href: '#timeline' },
  { label: 'Contact', href: '#cta' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { toggleTheme } = useTheme();

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 20);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 select-none ${isScrolled
            ? 'py-4 bg-[var(--bg-primary)]/80 border-b border-[var(--border-subtle)] backdrop-blur-md shadow-lg shadow-black/10 [html.light-theme_&]:shadow-slate-200/50'
            : 'py-6 md:py-8 bg-transparent border-b border-transparent'
          }`}
      >
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6 md:px-10">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2.5 transition-transform duration-200 hover:scale-105"
          >
            <img
              src="/logo.png"
              alt="Narun Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl object-cover border border-white/20 shadow-md"
              loading="eager"
              decoding="async"
            />
            <span className="font-black text-lg sm:text-xl tracking-widest bg-black text-white px-3.5 py-1 rounded-xl border border-white/20 shadow-md">
              NARUN
            </span>
          </a>

          {/* Desktop Menu + Theme Toggle */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs lg:text-[0.9rem] font-extrabold uppercase tracking-wider hover:text-indigo-500 [html.light-theme_&]:hover:text-indigo-600 transition-colors duration-200 text-[var(--text-primary)]"
              >
                {link.label}
              </a>
            ))}

            {/* Theme Toggle Button */}
            <motion.button
              onClick={(e) => toggleTheme(e)}
              whileHover={{ scale: 1.12, rotate: 15 }}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle Theme"
              className="p-2.5 rounded-full transition-all duration-300 border flex items-center justify-center bg-[var(--bg-secondary)] border-[var(--border-card)] text-yellow-400 [html.light-theme_&]:text-indigo-600 hover:border-yellow-400/50 [html.light-theme_&]:hover:border-indigo-500/50 shadow-[0_0_15px_rgba(250,204,21,0.2)] [html.light-theme_&]:shadow-[0_4px_12px_rgba(99,102,241,0.15)]"
            >
              <Sun className="w-4 h-4 block [html.light-theme_&]:hidden" />
              <Moon className="w-4 h-4 hidden [html.light-theme_&]:block" />
            </motion.button>
          </div>

          {/* Mobile Menu & Theme Controls */}
          <div className="flex items-center gap-4 md:hidden">
            <motion.button
              onClick={(e) => toggleTheme(e)}
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle Theme"
              className="p-2 rounded-full transition-all duration-300 border bg-[var(--bg-secondary)] border-[var(--border-card)] text-yellow-400 [html.light-theme_&]:text-indigo-600"
            >
              <Sun className="w-4 h-4 block [html.light-theme_&]:hidden" />
              <Moon className="w-4 h-4 hidden [html.light-theme_&]:block" />
            </motion.button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg transition-colors text-[var(--text-primary)]"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className="fixed inset-0 top-[70px] z-40 md:hidden flex flex-col justify-between p-8 backdrop-blur-xl transition-colors duration-500 bg-[var(--bg-primary)]/95 text-[var(--text-primary)]"
        >
          <div className="flex flex-col gap-6 mt-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-black uppercase tracking-wider hover:text-indigo-500 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="mb-12 font-mono text-xs opacity-50">
            © 2026 NARUN JS • CS ENGINEER
          </div>
        </div>
      )}
    </>
  );
};
