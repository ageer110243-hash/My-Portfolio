import React, { useEffect } from 'react';
import { FaEnvelope, FaFacebook, FaGithub, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  // Pure Purple Synthwave Interactive CSS effects inject karne ke liye
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      .footer-link {
        color: var(--text-muted);
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        display: inline-block;
      }
      .footer-link:hover {
        color: var(--primary-color) !important;
        text-shadow: 0 0 8px rgba(217, 70, 239, 0.5);
        transform: translateX(5px);
      }
      .social-box {
        width: 42px;
        height: 42px;
        background: var(--glass-bg);
        border: 1px solid var(--glass-border);
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--text-muted);
        text-decoration: none;
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }
      .social-box:hover {
        background: rgba(139, 92, 246, 0.1) !important;
        border-color: var(--primary-color) !important;
        color: var(--primary-color) !important;
        transform: translateY(-4px);
        box-shadow: 0 5px 15px rgba(217, 70, 239, 0.3), 0 0 10px rgba(139, 92, 246, 0.2);
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <footer style={{ 
      background: 'var(--bg-color)', 
      color: 'var(--text-color)', /* Fixed here with quotes */
      borderTop: '1px solid var(--glass-border)', 
      padding: '60px 6% 30px 6%', 
      position: 'relative', 
      zIndex: 10 
    }}>
      
      {/* Upper Grid Layout */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '40px',
        maxWidth: '1200px',
        margin: '0 auto',
        paddingBottom: '40px'
      }}>
        
        {/* Column 1: Brand Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))', 
              width: '38px', 
              height: '38px', 
              borderRadius: '10px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              fontWeight: 'bold', 
              fontSize: '1.2rem', 
              color: '#fff' 
            }}>
              A
            </div>
            <span style={{ fontSize: '1.4rem', fontWeight: 700, letterSpacing: '-0.5px' }}>Alamgeer</span>
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0, maxWidth: '320px' }}>
            Passionate Frontend Developer building modern, responsive, and elegant web experiences. Currently on the path to becoming a full MERN Stack developer.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0, color: '#fff' }}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.95rem' }}>
            <a href="#home" className="footer-link">Home</a>
            <a href="#about" className="footer-link">About</a>
            <a href="#skills" className="footer-link">Skills</a>
            <a href="#projects" className="footer-link">Projects</a>
            <a href="#resume" className="footer-link">Resume</a>
            <a href="#contact" className="footer-link">Contact</a>
          </div>
        </div>

        {/* Column 3: Social/Connect */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 600, margin: 0, color: '#fff' }}>Connect</h4>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {/* GitHub */}
            <a href="https://github.com/ageer110243-hash" target="_blank" rel="noreferrer" className="social-box" title="GitHub">
              <span style={{ display: 'flex', fontSize: '1.2rem' }}><FaGithub/></span>
            </a>
            {/* LinkedIn */}
            <a href="https://www.linkedin.com/in/alam-geer-15aa443a1/" target="_blank" rel="noreferrer" className="social-box" title="LinkedIn">
              <span style={{ display: 'flex', fontSize: '1.1rem' }}><FaLinkedinIn/></span>
            </a>
            {/* Facebook */}
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-box" title="Facebook">
              <span style={{ display: 'flex', fontSize: '1.2rem' }}><FaFacebook/></span>
            </a>
            {/* Email */}
            <a href="mailto:ageer110243@gmail.com" className="social-box" title="Email">
              <span style={{ display: 'flex', fontSize: '1.1rem' }}><FaEnvelope/></span>
            </a>
          </div>
        </div>
      </div>

      {/* Lower Copyright Area */}
      <div style={{ 
        borderTop: '1px solid var(--glass-border)', 
        paddingTop: '25px', 
        display: 'flex', 
        flexDirection: 'row', 
        flexWrap: 'wrap', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        gap: '15px',
        maxWidth: '1200px',
        margin: '0 auto',
        fontSize: '0.88rem',
        color: 'var(--text-muted)'
      }}>
        <p style={{ margin: 0 }}>© 2026 Alamgeer. All rights reserved.</p>
        <p style={{ margin: 0 }}>
          Designed & Developed with <span style={{ color: 'var(--primary-color)' }}>❤️</span> by Alamgeer Umrani
        </p>
      </div>
    </footer>
  );
}