import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (e?: React.MouseEvent) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme-preference');
      if (saved === 'light' || saved === 'dark') return saved;
      if (document.documentElement.dataset.theme === 'light' || document.documentElement.dataset.theme === 'dark') {
        return document.documentElement.dataset.theme as Theme;
      }
    }
    return 'dark';
  });

  const [ripplePos, setRipplePos] = useState<{ x: number; y: number } | null>(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Sync DOM attributes whenever theme changes
  const applyThemeToDOM = useCallback((newTheme: Theme) => {
    const root = document.documentElement;
    root.dataset.theme = newTheme;
    if (newTheme === 'light') {
      root.classList.add('light-theme');
      root.classList.remove('dark-theme');
    } else {
      root.classList.add('dark-theme');
      root.classList.remove('light-theme');
    }
    try {
      localStorage.setItem('theme-preference', newTheme);
    } catch (e) {}
  }, []);

  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme, applyThemeToDOM]);

  const toggleTheme = useCallback((e?: React.MouseEvent) => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark';
    const x = e?.clientX ?? (typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
    const y = e?.clientY ?? (typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

    // Modern View Transitions API (Chrome / Edge / Safari 18+) for 60fps circular expand
    if (typeof document !== 'undefined' && 'startViewTransition' in document) {
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const root = document.documentElement;

      const transition = (document as any).startViewTransition(() => {
        applyThemeToDOM(nextTheme);
        setTheme(nextTheme);
      });

      if (transition && transition.ready) {
        transition.ready.then(() => {
          root.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${endRadius}px at ${x}px ${y}px)`
              ],
            },
            {
              duration: 480,
              easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        }).catch(() => {});
      }
    } else {
      // High-performance Framer Motion circular ripple veil fallback
      setRipplePos({ x, y });
      setIsTransitioning(true);
      applyThemeToDOM(nextTheme);
      setTheme(nextTheme);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 400);
    }
  }, [theme, applyThemeToDOM]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {/* Fallback smooth ripple animation when View Transitions API is unsupported */}
      <AnimatePresence>
        {isTransitioning && ripplePos && (
          <motion.div
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 3.5, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed rounded-full pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 ${
              theme === 'dark' ? 'bg-[#F8FAFC]' : 'bg-[#0C0C0C]'
            }`}
            style={{
              left: ripplePos.x,
              top: ripplePos.y,
              width: '100vw',
              height: '100vw',
              aspectRatio: '1/1',
            }}
          />
        )}
      </AnimatePresence>

      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
