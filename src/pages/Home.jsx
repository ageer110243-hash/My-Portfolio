import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { FaHtml5, FaCss3Alt, FaReact, FaJsSquare, FaDownload, FaEye } from 'react-icons/fa';
import SkillsSection from '../components/SkillsSection';
import ProductSection from '../components/ProductSection';
import AboutSection from '../components/AboutSection';
import ContactSection from '../components/ContactSection';
import { profile, projects } from '../data/portfolioData';

const STATS = [
  { value: `${projects.length}+`, label: 'Projects Built' },
  { value: 'MERN', label: 'Stack Focus' },
  { value: '100%', label: 'Responsive' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
});

export default function Home() {
  const typedRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: ['MERN Stack Developer', 'Frontend Developer', 'React.js Enthusiast'],
      typeSpeed: 55,
      backSpeed: 30,
      backDelay: 1600,
      loop: true,
    });
    return () => typed.destroy();
  }, []);

  // Cursor glow ko seedha DOM pe move karte hain — har mouse move pe re-render nahi hota
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const onMove = (e) => {
      if (glowRef.current) glowRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <>
      <div ref={glowRef} className="cursor-glow" aria-hidden="true" />

      <section id="home" className="hero">
        <div className="container hero-grid">
          <div>
            <motion.span className="status-pill" {...fadeUp(0)}>
              <span className="status-dot" /> Available for internships & freelance
            </motion.span>

            <motion.p className="hero-greeting" {...fadeUp(0.05)}>Hi, I'm</motion.p>
            <motion.h1 className="hero-title gradient-text" {...fadeUp(0.1)}>{profile.name}</motion.h1>

            <motion.h2 className="hero-role" {...fadeUp(0.2)}>
              <span className="typed" ref={typedRef} />
            </motion.h2>

            <motion.p className="hero-desc" {...fadeUp(0.3)}>
              I am a passionate Frontend Developer and aspiring MERN Stack Developer who loves crafting modern,
              responsive, and user-friendly web applications. I transform creative ideas into interactive digital
              experiences using HTML, CSS, Bootstrap, JavaScript, and React.js — always learning, always shipping.
            </motion.p>

            <motion.div className="hero-cta" {...fadeUp(0.4)}>
              <a href="#projects" className="btn btn-primary">
                <FaEye /> View My Projects
              </a>
              <a href={profile.resume} download className="btn btn-outline">
                <FaDownload /> Download Resume
              </a>
            </motion.div>

            <motion.div className="hero-stats" {...fadeUp(0.5)}>
              {STATS.map((s) => (
                <div key={s.label} className="hero-stat">
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="hero-avatar">
              <div className="hero-avatar-inner">
                <img src="/hero.png" alt={profile.name} />
              </div>
              <motion.span className="float-chip c1" animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                <FaHtml5 style={{ color: '#E34F26' }} />
              </motion.span>
              <motion.span className="float-chip c2" animate={{ y: [0, 12, 0] }} transition={{ duration: 3.6, repeat: Infinity }}>
                <FaCss3Alt style={{ color: '#1572B6' }} />
              </motion.span>
              <motion.span className="float-chip c3" animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4.2, repeat: Infinity }}>
                <FaReact style={{ color: '#61DAFB' }} />
              </motion.span>
              <motion.span className="float-chip c4" animate={{ y: [0, -10, 0] }} transition={{ duration: 3.3, repeat: Infinity }}>
                <FaJsSquare style={{ color: '#F7DF1E' }} />
              </motion.span>
            </div>
          </motion.div>
        </div>
      </section>

      <SkillsSection />
      <ProductSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
