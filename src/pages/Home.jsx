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
    { name: "JavaScript", level: "82%", icon: <FaJsSquare style={{ color: '#F7DF1E' }} /> },
    { name: "React.js", level: "80%", icon: <FaReact style={{ color: '#61DAFB' }} /> },
    { name: "Responsive Design", level: "92%", icon: <FaLaptopCode style={{ color: 'var(--primary-color)' }} /> }, // Theme Adaptive Cyan/Fuchsia to Purple
  ];

  return (
    <div style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '100vh', width: '100%', position: 'relative', overflow: 'hidden' }}>
      
      {/* Glow engine tracker - Pure Purple Synthwave Radial Vibe */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(217, 70, 239, 0.12) 0%, rgba(139, 92, 246, 0.05) 50%, transparent 80%)',
          borderRadius: '50%',
          pointerEvents: 'none',
          transform: `translate(${mousePos.x - 250}px, ${mousePos.y - 250}px)`,
          zIndex: 0,
          transition: 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)'
        }}
        className="hide-on-mobile"
      />

      {/* HERO */}
      <section style={{ minHeight: '95vh', display: 'flex', alignItems: 'center', justifycontent: 'center', padding: '140px 6% 60px', position: 'relative', zIndex: 1 }} className="responsive-hero">
        <div style={{ flex: '1', minWidth: '280px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          
          <motion.h1 
  initial={{ opacity: 0, x: -30 }} 
  animate={{ opacity: 1, x: 0 }} 
  transition={{ duration: 0.6 }} 
  style={{ 
    fontSize: 'clamp(2.5rem, 6vw, 4.8rem)', 
    fontWeight: 800, 
    fontFamily: 'var(--font-heading)', 
    background: 'linear-gradient(135deg, var(--primary-color) 30%, var(--secondary-color) 90%)', 
    WebkitBackgroundClip: 'text', 
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',       /* Standard fallback */
    textFillColor: 'transparent', /* Standard fallback */
    color: 'transparent',         /* Global fallback */
    marginBottom: '10px' 
  }}
>
  Alamgeer
</motion.h1>

          <motion.h2 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.3, duration: 0.6 }} 
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)', color: 'var(--primary-color)', fontWeight: 600, marginBottom: '25px' }}
          >
            MERN Stack Developer<span style={{ color: 'var(--primary-color)', animation: 'cyberBlink 1s infinite' }}>|</span>
          </motion.h2>

          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.95rem, 1.5vw, 1.05rem)', lineHeight: '1.8', marginBottom: '40px', maxWidth: '620px' }}>
            I am a passionate Frontend Developer and aspiring MERN Stack Developer who loves crafting modern, responsive, and user-friendly web applications. I transform creative ideas into interactive digital experiences using HTML, CSS, Bootstrap, JavaScript, and React.js — always learning, always shipping.
          </p>

          <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <a href="#projects" style={{ textDecoration: 'none', background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))', color: '#fff', padding: '14px 32px', borderRadius: '50px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '10px', boxShadow: '0 0 25px rgba(217, 70, 239, 0.4)' }}>
              <FaEye /> View My Projects
            </a>
            
            <a href="#resume" style={{ textDecoration: 'none', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', color: 'var(--primary-color)', padding: '14px 32px', borderRadius: '50px', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '10px', transition: 'all 0.3s ease' }} className="resume-btn-hover">
              <FaDownload /> Download Resume
            </a>
          </div>
        </div>

        <div style={{ flex: '1', display: 'flex', justifyContent: 'center', alignItems: 'center', minWidth: '280px' }} className="hero-img-container">
          <div style={{ position: 'relative', width: 'clamp(260px, 35vw, 380px)', height: 'clamp(260px, 35vw, 380px)', borderRadius: '50%', padding: '12px', background: 'linear-gradient(135deg, rgba(217, 70, 239, 0.25), rgba(139, 92, 246, 0.25))', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: 'var(--bg-color)', overflow: 'hidden' }}>
              <img src="/hero.png" alt="Alamgeer" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.88 }} />
            </div>
            
            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 3, repeat: Infinity }} style={{ position: 'absolute', top: '10px', right: '0px', background: 'var(--glass-bg)', padding: '12px', borderRadius: '14px', border: '1px solid var(--glass-border)', fontSize: '1.6rem', display: 'flex' }}><FaHtml5 style={{ color: '#E34F26' }} /></motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 3.6, repeat: Infinity }} style={{ position: 'absolute', bottom: '40px', left: '-15px', background: 'var(--glass-bg)', padding: '12px', borderRadius: '14px', border: '1px solid var(--glass-border)', fontSize: '1.6rem', display: 'flex' }}><FaCss3Alt style={{ color: '#1572B6' }} /></motion.div>
            <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 4.2, repeat: Infinity }} style={{ position: 'absolute', top: '90px', left: '-20px', background: 'var(--glass-bg)', padding: '12px', borderRadius: '14px', border: '1px solid var(--glass-border)', fontSize: '1.6rem', display: 'flex' }}><FaReact style={{ color: '#61DAFB' }} /></motion.div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: '100px 6%', background: 'linear-gradient(to bottom, var(--bg-color), rgba(9, 6, 31, 0.4))', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <span style={{ border: '1px solid var(--glass-border)', background: 'var(--glass-bg)', color: 'var(--primary-color)', padding: '6px 18px', borderRadius: '25px', fontSize: '0.78rem', textTransform: 'uppercase', fontWeight: 600 }}>My Skills</span>
          <h2 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', fontFamily: 'var(--font-heading)', fontWeight: 700, marginTop: '15px', marginBottom: '12px', color: 'var(--text-color)' }}>Tech I Work With</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '25px' }}>
          {techSkills.map((skill, idx) => (
            <div key={idx} className="glass-card" style={{ padding: '25px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>{skill.icon}<span style={{ fontWeight: 600, color: 'var(--text-color)' }}>{skill.name}</span></div>
                <span style={{ color: 'var(--primary-color)', fontWeight: 600 }}>{skill.level}</span>
              </div>
              <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: skill.level, height: '100%', background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }} />
              </div>
            </div>
          ))}
        </div>
      </section>
       
      <ProductSection/>
      <AboutSection/>
      <ContactSection /> 

      <style>{`
        @keyframes cyberBlink { 50% { opacity: 0; } }
        @media (max-width: 968px) {
          .responsive-hero { flex-direction: column-reverse !important; text-align: center !important; padding-top: 100px !important; }
          .responsive-hero div { align-items: center !important; justify-content: center !important; }
          .hero-img-container { margin-bottom: 40px !important; }
          .hide-on-mobile { display: none !important; }
        }
        .resume-btn-hover:hover {
          background: rgba(217, 70, 239, 0.05) !important;
          border-color: var(--primary-color) !important;
          box-shadow: 0 0 15px rgba(217, 70, 239, 0.2);
        }
      `}</style>
    </div>
  );
}