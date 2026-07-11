import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Responsive breakpoints aur hover effects handle karne ke liye simple CSS inject
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      .nav-desktop-links {
        display: flex !important;
      }
      .nav-hamburger-icon {
        display: none !important;
      }
      .nav-item-link {
        transition: color 0.3s ease, transform 0.2s ease;
      }
      .nav-item-link:hover {
        color: #00E5FF !important;
      }
      @media (max-width: 768px) {
        .nav-desktop-links {
          display: none !important;
        }
        .nav-hamburger-icon {
          display: block !important;
        }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      padding: '15px 6%',
      background: 'rgba(5, 8, 22, 0.95)',
      backdropFilter: 'blur(12px)',
      borderBottom: '1px solid var(--glass-border)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      zIndex: 999,
      boxSizing: 'border-box'
    }}>
      
      {/* 🅰️ Premium Theme Logo (Exactly like Footer Setup) */}
      <Link to="/" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, #00E5FF, #8B5CF6)', 
          width: '36px', 
          height: '36px', 
          borderRadius: '9px', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          fontWeight: 'bold', 
          fontSize: '1.15rem', 
          color: '#000' 
        }}>
          A
        </div>
        <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.5px' }}>
          Alamgeer
        </span>
      </Link>

      {/* 💻 Desktop Menu Links */}
      <div className="nav-desktop-links" style={{ display: 'flex', gap: '30px' }}>
        <Link to="/" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Home</Link>
        <Link to="/about" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>About</Link>
        <Link to="/skills" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Skills</Link>
        <Link to="/projects" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Projects</Link>
        <Link to="/resume" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Resume</Link>
        <Link to="/contact" className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontWeight: 500 }}>Contact</Link>
      </div>

      {/* 📱 Responsive Hamburger/Cross Icon Button */}
      <div 
        className="nav-hamburger-icon"
        style={{ cursor: 'pointer', color: '#fff', fontSize: '1.5rem', display: 'none', zIndex: 1000 }}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <FaTimes /> : <FaBars />}
      </div>

      {/* 📱 Mobile Dropdown Panel Drawer */}
      <div style={{
        display: mobileOpen ? 'flex' : 'none',
        flexDirection: 'column',
        position: 'absolute',
        top: '100%',
        left: 0,
        width: '100%',
        background: 'rgba(5, 8, 22, 0.98)',
        borderBottom: '1px solid var(--glass-border)',
        padding: '25px 6%',
        gap: '20px',
        boxSizing: 'border-box',
        zIndex: 998
      }}>
        <Link to="/" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>Home</Link>
        <Link to="/about" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>About</Link>
        <Link to="/skills" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>Skills</Link>
        <Link to="/projects" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>Projects</Link>
        <Link to="/resume" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>Resume</Link>
        <Link to="/contact" onClick={() => setMobileOpen(false)} className="nav-item-link" style={{ textDecoration: 'none', color: '#fff', fontSize: '1.05rem' }}>Contact</Link>
      </div>

    </nav>
  );
}