import React from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';

export default function ContactSection() {
  const contactInfo = [
    { label: "EMAIL", value: "ageer110243@gmail.com", icon: <FaEnvelope /> },
    { label: "PHONE", value: "+92 306 3230434", icon: <FaPhone /> },
    { label: "LOCATION", value: "Pakistan", icon: <FaMapMarkerAlt /> },
    { label: "GITHUB", value: " github.com/ageer110243-hash", icon: <FaGithub /> },
    { label: "LINKEDIN", value: "alam geer", icon: <FaLinkedin /> },
  ];

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        <div className="section-header center">
          <span className="section-tag"><span className="tag-bracket">{'<'}</span>Contact<span className="tag-bracket">{' />'}</span></span>
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-lede">Have a project in mind or just want to say hi? My inbox is always open.</p>
        </div>

        {/* Main Grid Wrapper */}
        <div className="contact-grid-layout" style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '30px', alignItems: 'start' }}>

          {/* LEFT SIDE: INPUT FORM */}
          <div className="glass-card" style={{ padding: '36px' }}>
            <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="field-label">Name</label>
                <input type="text" placeholder="Your full name" className="field-input" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="field-label">Email</label>
                <input type="email" placeholder="your@email.com" className="field-input" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="field-label">Subject</label>
                <input type="text" placeholder="Project inquiry" className="field-input" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label className="field-label">Message</label>
                <textarea placeholder="Tell me about your project..." rows="5" className="field-input" style={{ resize: 'none' }}></textarea>
              </div>

              <button type="submit" className="btn-premium" style={{ padding: '15px', width: '100%' }}>
                <FaPaperPlane /> Send Message
              </button>
            </form>
          </div>

          {/* RIGHT SIDE: INFO CARDS */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {contactInfo.map((info, idx) => (
              <motion.div
                whileHover={{ x: 6 }}
                key={idx}
                className="glass-card"
                style={{ display: 'flex', alignItems: 'center', gap: '18px', padding: '20px 24px' }}
              >
                <div style={{ background: 'rgba(var(--accent-rgb), 0.1)', border: '1px solid rgba(var(--accent-rgb), 0.2)', padding: '13px', borderRadius: '12px', fontSize: '1.2rem', color: 'var(--accent-color)', display: 'flex' }}>
                  {info.icon}
                </div>

                <div>
                  <div className="field-label" style={{ marginBottom: '4px' }}>
                    {info.label}
                  </div>
                  <div style={{ fontSize: '1rem', color: 'var(--text-color)', fontWeight: 500, fontFamily: 'var(--font-heading)' }}>
                    {info.value}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>

      <style>{`
        @media (max-width: 868px) {
          .contact-grid-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
