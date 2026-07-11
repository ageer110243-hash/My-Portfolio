import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';

export default function ContactSection() {
  const contactInfo = [
    { label: "EMAIL", value: "ageer110243@gmail.com", icon: <FaEnvelope />, color: '#00E5FF' },
    { label: "PHONE", value: "+92 306 3230434", icon: <FaPhone />, color: '#38BDF8' },
    { label: "LOCATION", value: "Pakistan", icon: <FaMapMarkerAlt />, color: '#A78BFA' },
    { label: "GITHUB", value: "github.com/alamgeer", icon: <FaGithub />, color: '#F472B6' },
    { label: "LINKEDIN", value: "linkedin.com/in/alam geer", icon: <FaLinkedin />, color: '#60A5FA' },
  ];

  return (
    <section id="contact" style={{ padding: '100px 6%', background: 'linear-gradient(to bottom, #06041d, #030014)', position: 'relative', zIndex: 1 }}>
      {/* Headings */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <span style={{ border: '1px solid rgba(0, 229, 255, 0.4)', background: 'rgba(0, 229, 255, 0.03)', color: '#00E5FF', padding: '6px 18px', borderRadius: '25px', fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}>
          Get In Touch
        </span>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontFamily: 'var(--font-heading)', fontWeight: 800, background: 'linear-gradient(to right, #00E5FF, #8B5CF6)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', marginTop: '15px', marginBottom: '12px' }}>
          Let's Work Together
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1.05rem' }}>Have a project in mind or just want to say hi? My inbox is always open.</p>
      </div>

      {/* Main Grid Wrapper */}
      <div className="contact-grid-layout" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '40px', alignItems: 'start' }}>
        
        {/* LEFT SIDE: INPUT FORM */}
        <div className="glass-card" style={{ padding: '40px', background: 'rgba(9, 6, 31, 0.5)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '20px' }}>
          <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: '#94A3B8', letterSpacing: '1.5px', fontWeight: 600 }}>NAME</label>
              <input type="text" placeholder="Your full name" style={{ width: '100%', padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none', transition: '0.3s', fontSize: '0.95rem' }} className="cyber-input" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: '#94A3B8', letterSpacing: '1.5px', fontWeight: 600 }}>EMAIL</label>
              <input type="email" placeholder="your@email.com" style={{ width: '100%', padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none', transition: '0.3s', fontSize: '0.95rem' }} className="cyber-input" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: '#94A3B8', letterSpacing: '1.5px', fontWeight: 600 }}>SUBJECT</label>
              <input type="text" placeholder="Project inquiry" style={{ width: '100%', padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none', transition: '0.3s', fontSize: '0.95rem' }} className="cyber-input" />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '0.75rem', color: '#94A3B8', letterSpacing: '1.5px', fontWeight: 600 }}>MESSAGE</label>
              <textarea placeholder="Tell me about your project..." rows="5" style={{ width: '100%', padding: '16px', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '12px', color: '#fff', outline: 'none', transition: '0.3s', fontSize: '0.95rem', resize: 'none' }} className="cyber-input"></textarea>
            </div>

            <button type="submit" style={{ background: 'linear-gradient(135deg, #00E5FF, #8B5CF6)', color: '#000', padding: '16px', borderRadius: '12px', border: 'none', fontWeight: 700, fontSize: '1rem', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', boxShadow: '0 5px 20px rgba(0, 229, 255, 0.3)', transition: '0.3s' }} className="submit-btn-glow">
              <FaPaperPlane /> Send Message
            </button>
          </form>
        </div>

        {/* RIGHT SIDE: INFO CARDS LINK LINES */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {contactInfo.map((info, idx) => (
            <motion.div 
              whileHover={{ x: 8 }}
              key={idx} 
              className="glass-card" 
              style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '22px 30px', background: 'rgba(9, 6, 31, 0.5)', border: '1px solid rgba(255,255,255,0.04)', borderRadius: '16px' }}
            >
              {/* Box Cyan Gradient Icon Box */}
              <div style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.2), rgba(139,92,246,0.2))', border: '1px solid rgba(0,229,255,0.3)', padding: '14px', borderRadius: '12px', fontSize: '1.3rem', color: '#00E5FF', display: 'flex' }}>
                {info.icon}
              </div>
              
              <div>
                <div style={{ fontSize: '0.72rem', color: '#94A3B8', letterSpacing: '1.5px', fontWeight: 600, marginBottom: '4px' }}>
                  {info.label}
                </div>
                <div style={{ fontSize: '1.05rem', color: '#fff', fontWeight: 500, fontFamily: 'var(--font-heading)' }}>
                  {info.value}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <style>{`
        .cyber-input:focus {
          border-color: #00E5FF !important;
          background: rgba(0, 229, 255, 0.02) !important;
          box-shadow: 0 0 15px rgba(0, 229, 255, 0.1);
        }
        @media (max-width: 868px) {
          .contact-grid-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}