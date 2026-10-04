import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaEnvelope, FaFacebook, FaGithub, FaLinkedinIn, FaArrowUp } from 'react-icons/fa';
import { profile } from '../data/portfolioData';

const QUICK_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/resume', label: 'Resume' },
  { to: '/contact', label: 'Contact' },
];

const SOCIALS = [
  { href: profile.github, label: 'GitHub', icon: <FaGithub /> },
  { href: profile.linkedin, label: 'LinkedIn', icon: <FaLinkedinIn /> },
  { href: profile.facebook, label: 'Facebook', icon: <FaFacebook /> },
  { href: `mailto:${profile.email}`, label: 'Email', icon: <FaEnvelope /> },
];

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-about">
              <Link to="/" className="brand">
                <img src="/favicon.svg" alt="" className="brand-mark" />
                {profile.name}
              </Link>
              <p>
                Passionate Frontend Developer building modern, responsive, and elegant web experiences.
                Currently on the path to becoming a full MERN Stack developer.
              </p>
            </div>

            <div>
              <h4>Quick Links</h4>
              <ul className="footer-links">
                {QUICK_LINKS.map((link) => (
                  <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            <div>
              <h4>Connect</h4>
              <div className="socials">
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="social-box"
                    title={s.label}
                    aria-label={s.label}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
            <p>
              Designed & Developed with <span style={{ color: 'var(--primary-color)' }}>❤</span> by {profile.fullName}
            </p>
          </div>
        </div>
      </footer>

      {showBackToTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top-btn"
          aria-label="Back to top"
          title="Back to top"
        >
          <FaArrowUp />
        </button>
      )}
    </>
  );
}
