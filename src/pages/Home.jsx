import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaBootstrap, FaJsSquare, FaReact, FaDownload, FaEye, FaLaptopCode } from 'react-icons/fa';
import ContactSection from '../components/ContactSection';
import ResumeSection from '../components/ResumeSection';
import AboutSection from '../components/AboutSection';
import ProductSection from '../components/ProductSection';

export default function Home() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const techSkills = [
    { name: "HTML5", level: "95%", icon: <FaHtml5 style={{ color: '#E34F26' }} /> },
    { name: "CSS3", level: "90%", icon: <FaCss3Alt style={{ color: '#1572B6' }} /> },
    { name: "Bootstrap", level: "88%", icon: <FaBootstrap style={{ color: '#7952B3' }} /> },
    { name: "JavaScript", level: "82%", icon: <FaJsSquare style={{ color: '#F0B90B' }} /> },
    { name: "React.js", level: "80%", icon: <FaReact style={{ color: '#61DAFB' }} /> },
    { name: "Responsive Design", level: "92%", icon: <FaLaptopCode style={{ color: 'var(--primary-color)' }} /> },
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '100vh', width: '100%', position: 'relative', overflow: 'hidden' }}>

      {/* Cursor-tracking ambient glow */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(var(--primary-rgb), 0.1) 0%, rgba(var(--accent-rgb), 0.04) 50%, transparent 80%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          transform: `translate(${mousePos.x - 250}px, ${mousePos.y - 250}px)`,
          zIndex: 0,
          transition: 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)'
        }}
        className="hide-on-mobile"
      />

      {/* HERO */}
      <section style={{ minHeight: '92vh', display: 'flex', alignItems: 'center', padding: '150px 6% 60px', position: 'relative', zIndex: 1 }} className="responsive-hero">
        <div style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-tag"
            style={{ width: 'fit-content', marginBottom: '22px' }}
          >
            <span className="tag-bracket">{'<'}</span>Hero<span className="tag-bracket">{' />'}</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.6rem, 6vw, 4.6rem)',
              fontWeight: 800,
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-color)',
              letterSpacing: '-0.02em',
              marginBottom: '10px'
            }}
          >
            Alamgeer
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{ fontSize: 'clamp(1.3rem, 2.6vw, 1.9rem)', color: 'var(--primary-color)', fontWeight: 600, marginBottom: '25px', fontFamily: 'var(--font-mono)' }}
          >
            MERN Stack Developer<span style={{ color: 'var(--accent-color)', animation: 'cyberBlink 1s infinite' }}>_</span>
          </motion.h2>

          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', lineHeight: '1.8', marginBottom: '40px', maxWidth: '600px' }}>
            I am a passionate Frontend Developer and aspiring MERN Stack Developer who loves crafting modern, responsive, and user-friendly web applications. I transform creative ideas into interactive digital experiences using HTML, CSS, Bootstrap, JavaScript, and React.js — always learning, always shipping.
          </p>

          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-premium">
              <FaEye /> View My Projects
            </a>

            <a href="#resume" className="btn-outline">
              <FaDownload /> Download Resume
            </a>
          </div>
        </div>

        <div style={{ flex: '1', display: 'flex', justifyContent: 'center', alignItems: 'center', minWidth: '280px' }} className="hero-img-container">
          <div style={{ position: 'relative', width: 'clamp(260px, 35vw, 380px)', height: 'clamp(260px, 35vw, 380px)', borderRadius: '50%', padding: '12px', background: 'linear-gradient(135deg, rgba(var(--primary-rgb), 0.22), rgba(var(--accent-rgb), 0.22))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--surface-color)', overflow: 'hidden', border: '1px solid var(--border-color)' }}>
              <img src="/hero.png" alt="Alamgeer" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>

            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity }} className="glass-card" style={{ position: 'absolute', top: '10px', right: '0px', padding: '12px', borderRadius: '14px', fontSize: '1.6rem', display: 'flex' }}><FaHtml5 style={{ color: '#E34F26' }} /></motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 3.6, repeat: Infinity }} className="glass-card" style={{ position: 'absolute', bottom: '40px', left: '-15px', padding: '12px', borderRadius: '14px', fontSize: '1.6rem', display: 'flex' }}><FaCss3Alt style={{ color: '#1572B6' }} /></motion.div>
            <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4.2, repeat: Infinity }} className="glass-card" style={{ position: 'absolute', top: '90px', left: '-20px', padding: '12px', borderRadius: '14px', fontSize: '1.6rem', display: 'flex' }}><FaReact style={{ color: '#61DAFB' }} /></motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section" style={{ background: 'var(--bg-secondary)', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <div className="section-header center">
            <span className="section-tag"><span className="tag-bracket">{'<'}</span>Skills<span className="tag-bracket">{' />'}</span></span>
            <h2 className="section-title">Tech I Work With</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '22px' }}>
            {techSkills.map((skill, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '24px' }} data-aos="fade-up" data-aos-delay={idx * 60}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                    <span style={{ fontSize: '1.3rem', display: 'flex' }}>{skill.icon}</span>
                    <span style={{ fontWeight: 600, color: 'var(--text-color)' }}>{skill.name}</span>
                  </div>
                  <span style={{ color: 'var(--primary-color)', fontWeight: 600, fontFamily: 'var(--font-mono)', fontSize: '0.9rem' }}>{skill.level}</span>
                </div>
                <div style={{ width: '100%', height: '6px', background: 'var(--border-color)', borderRadius: '10px', overflow: 'hidden' }}>
                  <div style={{ width: skill.level, height: '100%', background: 'linear-gradient(to right, var(--primary-color), var(--accent-color))' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductSection />
      <AboutSection />
      <ContactSection />

      <style>{`
        @keyframes cyberBlink { 50% { opacity: 0; } }
        @media (max-width: 968px) {
          .responsive-hero { flex-direction: column-reverse !important; text-align: center !important; padding-top: 100px !important; }
          .responsive-hero > div { align-items: center !important; justify-content: center !important; }
          .hero-img-container { margin-bottom: 40px !important; }
          .hide-on-mobile { display: none !important; }
        }
      `}</style>
    </div>
  );
}
