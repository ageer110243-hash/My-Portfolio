import { FaDownload, FaEnvelope } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { profile } from '../data/portfolioData';

export default function ResumeSection() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-badge">Resume</span>
          <h2 className="section-title">My Full <span className="gradient-text">CV</span></h2>
          <p className="section-subtitle">Get a detailed overview of my experience, education, and technical stack skills.</p>
        </div>

        <div className="card resume-panel" data-aos="zoom-in">
          {/* Decorative CV preview */}
          <div className="cv-mock" aria-hidden="true">
            <div className="cv-avatar" />
            <div className="cv-line accent" />
            <div className="cv-line w40" />
            <div className="cv-gap" />
            <div className="cv-line" />
            <div className="cv-line w80" />
            <div className="cv-line w60" />
            <div className="cv-gap" />
            <div className="cv-line w80" />
            <div className="cv-line w40" />
            <span className="cv-tag">CV PREVIEW · PDF</span>
          </div>

          <div className="resume-info">
            <h3>{profile.name} — Frontend Developer</h3>
            <p>
              Download my complete resume to explore my full academic background, technical skills toolkit,
              and structural web project experience.
            </p>
            <div className="resume-meta">
              <span className="chip">IT Student</span>
              <span className="chip">React.js</span>
              <span className="chip">MERN Learner</span>
            </div>
            <div className="hero-cta">
              <a href={profile.resume} download className="btn btn-primary">
                <FaDownload /> Download Resume
              </a>
              <Link to="/contact" className="btn btn-outline">
                <FaEnvelope /> Hire Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
