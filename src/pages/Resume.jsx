import React, { useEffect } from 'react';
import ResumeSection from '../components/ResumeSection';

export default function Resume() {
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes documentFloat {
        0% { transform: translateY(0px) rotate(0deg); }
        50% { transform: translateY(-12px) rotate(1deg); }
        100% { transform: translateY(0px) rotate(0deg); }
      }
      .cv-mockup-frame {
        animation: documentFloat 4s ease-in-out infinite;
      }
      .resume-summary-card {
        transition: all 0.4s ease;
      }
      .resume-summary-card:hover {
        transform: translateY(-4px) !important;
        border-color: var(--accent-color) !important;
        box-shadow: 0 14px 30px -14px rgba(var(--accent-rgb), 0.3) !important;
      }
      .tech-badge-item {
        transition: all 0.2s ease;
      }
      .tech-badge-item:hover {
        background: var(--accent-color) !important;
        color: #fff !important;
        border-color: var(--accent-color) !important;
        transform: translateY(-2px);
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const skillsSummary = [
    { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap"] },
    { category: "Backend Learning", items: ["Node.js", "Express.js", "MongoDB", "MERN Stack Architecture"] },
    { category: "Core IT Concepts", items: ["Data Structures", "Computer Networks", "Python Foundations"] }
  ];

  return (
    <div style={{ background: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '100vh', paddingBottom: '80px', animation: 'fadeInUp 0.8s ease-out' }}>

      {/* Main Component with the inner document preview */}
      <div className="cv-mockup-frame">
        <ResumeSection />
      </div>

      {/* Summary Blocks */}
      <div className="container" style={{ maxWidth: '850px', marginTop: '-20px', position: 'relative', zIndex: 1 }}>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '22px', marginBottom: '30px' }}>

          {/* Objective */}
          <div className="resume-summary-card glass-card" style={{ padding: '28px' }}>
            <h4 style={{ color: 'var(--accent-color)', fontWeight: 700, margin: '0 0 12px 0', fontSize: '1.1rem' }}>🎯 Career Objective</h4>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
              Motivated IT Student and Front-End/MERN Stack Developer aiming to secure an internship or freelance role to build high-performance web solutions.
            </p>
          </div>

          {/* Education */}
          <div className="resume-summary-card glass-card" style={{ padding: '28px' }}>
            <h4 style={{ color: 'var(--primary-color)', fontWeight: 700, margin: '0 0 12px 0', fontSize: '1.1rem' }}>🎓 Education</h4>
            <h5 style={{ color: 'var(--text-color)', margin: '0 0 4px 0', fontSize: '1rem' }}>Information Technology Track</h5>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', margin: '0 0 10px 0' }}>University Academic Level</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
              Focused on core computer networks setups, algorithmic implementations, and robust software logics.
            </p>
          </div>
        </div>

        {/* Skill matrix */}
        <div className="glass-card" style={{ padding: '30px' }}>
          <h4 style={{ color: 'var(--text-color)', fontWeight: 700, margin: '0 0 20px 0', fontSize: '1.2rem', textAlign: 'center' }}>⚙️ Technical Skillset Summary</h4>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {skillsSummary.map((skillBox, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: '15px', borderBottom: i !== skillsSummary.length - 1 ? '1px solid var(--border-color)' : 'none', paddingBottom: i !== skillsSummary.length - 1 ? '15px' : '0' }}>
                <span style={{ color: 'var(--accent-color)', fontWeight: 600, fontSize: '0.92rem', minWidth: '130px' }}>{skillBox.category}:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {skillBox.items.map((tech, idx) => (
                    <span key={idx} className="tech-badge-item chip">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
