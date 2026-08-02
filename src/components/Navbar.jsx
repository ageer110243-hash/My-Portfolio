import React, { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaBars, FaTimes, FaDownload } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const styleSheet = document.createElement('style');
    styleSheet.type = 'text/css';
    styleSheet.innerText = `
      .nav-desktop-links { display: flex !important; }
      .nav-hamburger-icon { display: none !important; }
      .nav-item-link {
        position: relative;
        transition: color 0.3s ease;
        padding-bottom: 4px;
      }
      .nav-item-link::after {
        content: '';
        position: absolute;
        left: 0;
        bottom: -2px;
        width: 0%;
        height: 2px;
        background: linear-gradient(90deg, var(--primary-color), var(--accent-color));
        transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        border-radius: 2px;
      }
      .nav-item-link:hover::after,
      .nav-item-link.active-link::after {
        width: 100%;
      }
      .nav-item-link:hover {
        color: var(--primary-color) !important;
      }
      .nav-item-link.active-link {
        color: var(--primary-color) !important;
      }
      @media (max-width: 900px) {
        .nav-desktop-links { display: none !important; }
        .nav-hamburger-icon { display: block !important; }
        .nav-resume-btn { display: none !important; }
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const linkClass = ({ isActive }) => `nav-item-link${isActive ? ' active-link' : ''}`;
  const linkStyle = { textDecoration: 'none', color: 'var(--text-color)', fontWeight: 500, fontSize: '0.92rem' };

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        padding: '14px 6%',
        background: scrolled ? 'rgba(var(--surface-rgb), 0.9)' : 'var(--bg-color)',
        backdropFilter: scrolled ? 'blur(14px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'none',
        borderBottom: '1px solid var(--border-color)',
        boxShadow: scrolled ? '0 8px 24px var(--shadow-color)' : 'none',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 999,
        boxSizing: 'border-box',
        transition: 'box-shadow 0.3s ease, background-color 0.4s ease',
      }}
    >
      {/* Logo */}
      <Link to="/" onClick={() => setMobileOpen(false)} style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div
          style={{
            background: 'linear-gradient(135deg, var(--primary-color), var(--secondary-color))',
            width: '36px',
            height: '36px',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontFamily: 'var(--font-mono)',
            fontSize: '1.05rem',
            color: '#fff',
          }}
        >
          A
        </div>
        <span style={{ fontSize: '1.2rem', fontWeight: 700, fontFamily: 'var(--font-heading)', color: 'var(--text-color)', letterSpacing: '-0.5px' }}>
          Alamgeer
        </span>
      </Link>

      {/* Desktop links */}
      <div className="nav-desktop-links" style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
        {LINKS.map((link) => (
          <NavLink key={link.to} to={link.to} end={link.to === '/'} className={linkClass} style={linkStyle}>
            {link.label}
          </NavLink>
        ))}
      </div>

      {/* Right side: theme toggle + resume button + mobile hamburger */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <ThemeToggle />

        <a
          href="#"
          download
          className="nav-resume-btn btn-premium"
          style={{ padding: '10px 22px', fontSize: '0.85rem' }}
        >
          <FaDownload /> Resume
        </a>

        <div
          className="nav-hamburger-icon"
          style={{ cursor: 'pointer', color: 'var(--text-color)', fontSize: '1.5rem', display: 'none', zIndex: 1000 }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        style={{
          display: mobileOpen ? 'flex' : 'none',
          flexDirection: 'column',
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'var(--bg-color)',
          borderBottom: '1px solid var(--border-color)',
          boxShadow: '0 12px 24px var(--shadow-color)',
          padding: '25px 6%',
          gap: '20px',
          boxSizing: 'border-box',
          zIndex: 998,
        }}
      >
        {LINKS.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            onClick={() => setMobileOpen(false)}
            className={linkClass}
            style={linkStyle}
          >
            {link.label}
          </NavLink>
        ))}
        <a href="#" download className="btn-premium" style={{ padding: '12px 22px', fontSize: '0.9rem', width: 'fit-content' }}>
          <FaDownload /> Download Resume
        </a>
      </div>
    </nav>
  );
}
