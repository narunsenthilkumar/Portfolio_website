import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { X, CheckCircle2, Sparkles, Send } from 'lucide-react';
import { ContactButton } from './ContactButton';

// ─── Preset Topics for Fast Form Completion ────────────────────────────────────
const TOPIC_PRESETS = [
  { label: "💼 Hiring / Project", text: "New Project Inquiry" },
  { label: "🤝 Collaboration", text: "Project Collaboration" },
  { label: "⚡ Freelance", text: "Freelance Work" },
  { label: "🚀 Quick Question", text: "General Inquiry" },
];

// ─── Floating label input ──────────────────────────────────────────────────────
interface FloatingInputProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  error?: string;
  disabled?: boolean;
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  label, value, onChange, type = 'text', error, disabled,
}) => {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;
  const isValid = value.trim().length > 0 && !error;

  return (
    <div className="relative mb-6 text-left">
      <motion.label
        animate={floating
          ? { y: -24, x: 0, scale: 0.82 }
          : { y: 12,  x: 16, scale: 1 }
        }
        transition={{ type: 'spring' as const, stiffness: 350, damping: 24 }}
        className="absolute left-0 top-0 text-xs uppercase tracking-wider pointer-events-none origin-left font-black z-20 text-[var(--text-secondary)] [html.light-theme_&]:text-indigo-700"
      >
        {label}
      </motion.label>

      <div className="relative flex items-center pt-2">
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          className={`w-full rounded-xl px-4 py-3.5 focus:outline-none transition-colors font-bold text-sm bg-[var(--bg-secondary)] text-[var(--text-primary)] border ${
            focused ? 'border-[#B600A8] [html.light-theme_&]:border-[#4338CA] shadow-[0_0_0_2px_#B600A8] [html.light-theme_&]:shadow-[0_0_0_2px_#4338CA]' : 'border-[var(--border-subtle)]'
          } ${error ? 'border-2 border-red-500' : ''}`}
        />
        {isValid && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-3.5 top-5 text-emerald-500 pointer-events-none z-20"
          >
            <CheckCircle2 className="w-5 h-5" />
          </motion.div>
        )}
      </div>

      {/* Bottom glowing gradient bar */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-xl overflow-hidden pointer-events-none">
        <motion.div
          className="w-full h-full bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00] [html.light-theme_&]:from-[#4338CA] [html.light-theme_&]:via-[#6D28D9] [html.light-theme_&]:to-[#C026D3]"
          initial={{ scaleX: 0 }}
          animate={focused ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ originX: 0 }}
        />
      </div>
      {error && <span className="text-[11px] text-red-500 font-extrabold mt-1 block pl-1 font-mono">{error}</span>}
    </div>
  );
};

// ─── Floating label textarea ──────────────────────────────────────────────────
interface FloatingTextareaProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
  error?: string;
  disabled?: boolean;
}

const FloatingTextarea: React.FC<FloatingTextareaProps> = ({
  label, value, onChange, rows = 3, error, disabled,
}) => {
  const [focused, setFocused] = useState(false);
  const floating = focused || value.length > 0;
  const isValid = value.trim().length > 0 && !error;

  return (
    <div className="relative mb-6 text-left">
      <motion.label
        animate={floating
          ? { y: -24, x: 0, scale: 0.82 }
          : { y: 12,  x: 16, scale: 1 }
        }
        transition={{ type: 'spring' as const, stiffness: 350, damping: 24 }}
        className="absolute left-0 top-0 text-xs uppercase tracking-wider pointer-events-none origin-left font-black z-20 text-[var(--text-secondary)] [html.light-theme_&]:text-indigo-700"
      >
        {label}
      </motion.label>

      <div className="relative flex items-center pt-2">
        <textarea
          rows={rows}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          disabled={disabled}
          className={`w-full rounded-xl px-4 py-3.5 focus:outline-none transition-colors font-bold text-sm resize-none bg-[var(--bg-secondary)] text-[var(--text-primary)] border ${
            focused ? 'border-[#B600A8] [html.light-theme_&]:border-[#4338CA] shadow-[0_0_0_2px_#B600A8] [html.light-theme_&]:shadow-[0_0_0_2px_#4338CA]' : 'border-[var(--border-subtle)]'
          } ${error ? 'border-2 border-red-500' : ''}`}
        />
        {isValid && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-3.5 top-5 text-emerald-500 pointer-events-none z-20"
          >
            <CheckCircle2 className="w-5 h-5" />
          </motion.div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-[2px] rounded-b-xl overflow-hidden pointer-events-none">
        <motion.div
          className="w-full h-full bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00] [html.light-theme_&]:from-[#4338CA] [html.light-theme_&]:via-[#6D28D9] [html.light-theme_&]:to-[#C026D3]"
          initial={{ scaleX: 0 }}
          animate={focused ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{ originX: 0 }}
        />
      </div>
      {error && <span className="text-[11px] text-red-500 font-extrabold mt-1 block pl-1 font-mono">{error}</span>}
    </div>
  );
};

// ─── CTA Section Component ────────────────────────────────────────────────────
export const CTASection: React.FC = () => {
  const [showForm, setShowForm]   = useState(false);
  const [name, setName]           = useState('');
  const [email, setEmail]         = useState('');
  const [subject, setSubject]     = useState('');
  const [content, setContent]     = useState('');
  const [errors, setErrors]       = useState<Record<string, string>>({});
  const [isSending, setIsSending] = useState(false);
  const [flying, setFlying]       = useState(false);

  const cardRef      = useRef<HTMLDivElement>(null);
  const submitBtnRef = useRef<HTMLButtonElement>(null);
  const canvasRef    = useRef<HTMLCanvasElement>(null);
  const startPosRef  = useRef({ x: 0, y: 0 });

  // 0-rerender MotionValues for smooth 3D tilt
  const rawTiltX = useMotionValue(0);
  const rawTiltY = useMotionValue(0);
  const smoothTiltX = useSpring(rawTiltX, { damping: 20, stiffness: 220 });
  const smoothTiltY = useSpring(rawTiltY, { damping: 20, stiffness: 220 });

  const filledFieldsCount = [name, email, subject, content].filter(v => v.trim().length > 0).length;
  const completionPercent = (filledFieldsCount / 4) * 100;

  useEffect(() => {
    const handleOpenForm = () => setShowForm(true);
    window.addEventListener('open-cta-contact', handleOpenForm);
    return () => window.removeEventListener('open-cta-contact', handleOpenForm);
  }, []);

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = -((y - cy) / cy) * 8;
    const rotY =  ((x - cx) / cx) * 8;
    rawTiltX.set(rotX);
    rawTiltY.set(rotY);
  };

  const handleCardMouseLeave = () => {
    rawTiltX.set(0);
    rawTiltY.set(0);
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!name.trim())    e.name    = 'Name is required';
    if (!email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(email)) e.email = 'Email is invalid';
    if (!subject.trim()) e.subject = 'Subject is required';
    if (!content.trim()) e.content = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const msg = `*Name:* ${name}\n*Email:* ${email}\n*Subject:* ${subject}\n\n*Message:*\n${content}`;
    window.open(`https://api.whatsapp.com/send?phone=919043487172&text=${encodeURIComponent(msg)}`, '_blank');

    const rect = submitBtnRef.current?.getBoundingClientRect();
    startPosRef.current = rect
      ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
      : { x: window.innerWidth / 2, y: window.innerHeight * 0.7 };

    setIsSending(true);
    setFlying(true);
  };

  const finishFlight = useCallback(() => {
    setName(''); setEmail(''); setSubject(''); setContent('');
    setErrors({}); setIsSending(false); setFlying(false); setShowForm(false);
  }, []);

  useEffect(() => {
    if (!flying) return;

    const p0 = { ...startPosRef.current };
    const p1 = { x: p0.x - 80,              y: p0.y + 120 };
    const p2 = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.2 };
    const p3 = { x: window.innerWidth + 160, y: -200 };

    let t = 0;
    const SPEED = 0.012;

    const tick = () => {
      const cvs = canvasRef.current;
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      if (!ctx) return;

      cvs.width  = window.innerWidth;
      cvs.height = window.innerHeight;

      ctx.clearRect(0, 0, cvs.width, cvs.height);

      const bx = (1-t)**3*p0.x + 3*(1-t)**2*t*p1.x + 3*(1-t)*t**2*p2.x + t**3*p3.x;
      const by = (1-t)**3*p0.y + 3*(1-t)**2*t*p1.y + 3*(1-t)*t**2*p2.y + t**3*p3.y;

      const isLight = document.documentElement.classList.contains('light-theme');

      ctx.save();
      ctx.translate(bx, by);
      ctx.scale(1.2, 1.2);
      ctx.fillStyle   = isLight ? '#4338CA' : '#B600A8';
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth   = 1.5;
      ctx.beginPath();
      ctx.moveTo(18, 0);
      ctx.lineTo(-14, -10);
      ctx.lineTo(-6, 0);
      ctx.lineTo(-14, 10);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      t += SPEED;
      if (t <= 1) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, cvs.width, cvs.height);
        finishFlight();
      }
    };

    const animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [flying, finishFlight]);

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.88, y: 30 },
    visible: { opacity: 1, scale: 1,    y: 0,  transition: { type: 'spring' as const, stiffness: 260, damping: 22 } },
    exit:    { opacity: 0, scale: 0.88, y: 30, transition: { duration: 0.22 } },
  };

  return (
    <section
      id="cta"
      className="w-full min-h-[75vh] flex flex-col justify-center items-center py-24 sm:py-32 md:py-40 px-5 relative z-30 select-none overflow-hidden transition-colors duration-500 bg-[var(--bg-primary)] text-[var(--text-primary)]"
    >
      <div className="max-w-4xl w-full flex flex-col items-center text-center">

        {/* Heading */}
        <motion.div layout="position" transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} className="flex flex-col items-center">
          <h2
            className="hero-heading font-black uppercase tracking-tight leading-none text-center"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
          >
            Let&apos;s build something incredible
          </h2>

          <AnimatePresence>
            {!showForm && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="font-light max-w-xl mt-6 text-center overflow-hidden text-[var(--text-secondary)] font-bold [html.light-theme_&]:text-slate-800"
                style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.25rem)' }}
              >
                Open to collaborations, hackathons, freelance projects, and full-time opportunities.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Form / Button toggle */}
        <div className="mt-10 sm:mt-12 w-full flex justify-center">
          <AnimatePresence mode="wait">
            {!showForm ? (
              <motion.div
                key="btn"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.28 }}
              >
                <ContactButton onClick={() => setShowForm(true)} />
              </motion.div>
            ) : (
              /* ── Contact Card ─────────────────────────────────────────────── */
              <motion.div
                key="form-card"
                variants={cardVariants}
                initial="hidden" animate="visible" exit="exit"
                className="relative p-[1.5px] rounded-2xl overflow-hidden w-full max-w-[500px]"
              >
                {/* Rotating gradient border */}
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 7, ease: 'linear', repeat: Infinity }}
                  className="absolute -inset-10 pointer-events-none bg-[conic-gradient(from_0deg,#B600A8,#7621B0,#BE4C00,#B600A8)] [html.light-theme_&]:bg-[conic-gradient(from_0deg,#4338CA,#6D28D9,#C026D3,#4338CA)]"
                  style={{
                    opacity: 0.85, filter: 'blur(2px)',
                  }}
                />

                {/* Card body */}
                <motion.div
                  ref={cardRef}
                  onMouseMove={handleCardMouseMove}
                  onMouseLeave={handleCardMouseLeave}
                  style={{
                    rotateX: smoothTiltX,
                    rotateY: smoothTiltY,
                    transformStyle: 'preserve-3d',
                    perspective: 1000,
                  }}
                  className="relative rounded-2xl p-6 sm:p-8 z-10 overflow-hidden transition-all duration-300 bg-[var(--bg-primary)] border-[var(--border-card)] shadow-2xl shadow-black/70 [html.light-theme_&]:shadow-indigo-500/15"
                >
                  {/* Form Completion Progress Bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-slate-200/20 overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-[#B600A8] via-[#7621B0] to-[#BE4C00] [html.light-theme_&]:from-[#4338CA] [html.light-theme_&]:via-[#6D28D9] [html.light-theme_&]:to-[#C026D3]"
                      animate={{ width: `${completionPercent}%` }}
                      transition={{ duration: 0.35, ease: 'easeOut' }}
                    />
                  </div>

                  {/* Close button */}
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="absolute top-4 right-4 p-1.5 rounded-full transition-all duration-200 z-20 text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/10 [html.light-theme_&]:hover:bg-slate-100"
                    aria-label="Close form"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-black uppercase tracking-wide text-left flex items-center gap-2 text-[var(--text-primary)]">
                      <Sparkles className="w-4 h-4 text-indigo-500" />
                      Send a Message
                    </h3>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-600 font-black">
                      {filledFieldsCount}/4 Fields Ready
                    </span>
                  </div>

                  {/* Quick Preset Topic Selectors for Maximum User Efficiency */}
                  <div className="mb-5 flex flex-wrap gap-2 text-left">
                    <span className="w-full text-[11px] uppercase tracking-widest font-black font-mono mb-1 block text-purple-400 [html.light-theme_&]:text-indigo-800">
                      Quick Topics (Click to pre-fill subject):
                    </span>
                    {TOPIC_PRESETS.map((preset, i) => (
                      <motion.button
                        key={i}
                        type="button"
                        whileHover={{ scale: 1.06 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => setSubject(preset.text)}
                        className={`text-xs px-3 py-1.5 rounded-full font-extrabold transition-all duration-200 border ${
                          subject === preset.text
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md'
                            : 'bg-[var(--bg-secondary)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-purple-400 [html.light-theme_&]:hover:border-indigo-600 [html.light-theme_&]:hover:bg-indigo-50'
                        }`}
                      >
                        {preset.label}
                      </motion.button>
                    ))}
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-2">
                    <FloatingInput label="Your Name"  value={name}    onChange={setName}    error={errors.name}    disabled={isSending} />
                    <FloatingInput label="Your Email" value={email}   onChange={setEmail}   type="email" error={errors.email} disabled={isSending} />
                    <FloatingInput label="Subject"    value={subject} onChange={setSubject} error={errors.subject} disabled={isSending} />
                    <FloatingTextarea label="Message" value={content} onChange={setContent} error={errors.content} disabled={isSending} rows={3} />

                    <motion.button
                      ref={submitBtnRef}
                      type="submit"
                      disabled={isSending}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.96 }}
                      className="w-full mt-2 py-3.5 px-6 rounded-full text-white font-black uppercase tracking-widest text-xs sm:text-sm transition-all duration-200 shadow-lg relative overflow-hidden flex justify-center items-center gap-2"
                      style={{
                        background: 'var(--accent-btn-gradient)',
                        boxShadow: 'var(--accent-btn-shadow)',
                        outline: 'var(--accent-btn-outline)',
                        outlineOffset: '-3px',
                      }}
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSending ? 'Launching...' : 'Send Message'}</span>
                    </motion.button>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Flight Canvas Overlay */}
      {flying && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50"
        />
      )}
    </section>
  );
};
