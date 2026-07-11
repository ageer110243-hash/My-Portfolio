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
        transform: scale(1.02) !important;
        background: rgba(255, 255, 255, 0.04) !important;
        border-color: rgba(0, 229, 255, 0.3) !important;
      }
      .tech-badge-item {
        transition: all 0.2s ease;
      }
      .tech-badge-item:hover {
        background: #00E5FF !important;
        color: #000 !important;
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
    <div style={{ background: '#09061f', color: '#fff', minHeight: '100vh', paddingBottom: '80px', animation: 'fadeInUp 0.8s ease-out' }}>
      
      {/* 📥 Main Component with the inner document preview */}
      <div className="cv-mockup-frame">
        <ResumeSection />
      </div>

      {/* 📊 Summary Blocks */}
      <div style={{ padding: '0 6%', maxWidth: '850px', margin: '-20px auto 0 auto', position: 'relative', zIndex: 1 }}>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '25px', marginBottom: '40px' }}>
          
          {/* Objective */}
          <div className="resume-summary-card" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '20px', padding: '30px', backdropFilter: 'blur(8px)' }}>
            <h4 style={{ color: '#00E5FF', fontWeight: 700, margin: '0 0 12px 0', fontSize: '1.15rem' }}>🎯 Career Objective</h4>
            <p style={{ color: '#94A3B8', fontSize: '0.92rem', lineHeight: '1.6', margin: 0 }}>
              Motivated IT Student and Front-End/MERN Stack Developer aiming to secure an internship or freelance role to build high-performance web solutions.
            </p>
          </div>

          {/* Education */}
          <div className="resume-summary-card" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '20px', padding: '30px', backdropFilter: 'blur(8px)' }}>
            <h4 style={{ color: '#8B5CF6', fontWeight: 700, margin: '0 0 12px 0', fontSize: '1.15rem' }}>🎓 Education</h4>
            <h5 style={{ color: '#fff', margin: '0 0 4px 0', fontSize: '1rem' }}>Information Technology Track</h5>
            <p style={{ color: '#94A3B8', fontSize: '0.88rem', margin: '0 0 10px 0' }}>University Academic Level</p>
            <p style={{ color: '#cbd5e1', fontSize: '0.9rem', margin: 0, lineHeight: '1.5' }}>
              Focused on core computer networks setups, algorithmic implementations, and robust software logics.
            </p>
          </div>
        </div>

        {/* Skill matrix grid with badge transformation logic */}
        <div style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.04)', borderRadius: '20px', padding: '30px' }}>
          <h4 style={{ color: '#fff', fontWeight: 700, margin: '0 0 20px 0', fontSize: '1.25rem', textAlign: 'center' }}>⚙️ Technical Skillset Summary</h4>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {skillsSummary.map((skillBox, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: '15px', borderBottom: i !== skillsSummary.length - 1 ? '1px solid rgba(255, 255, 255, 0.03)' : 'none', paddingBottom: i !== skillsSummary.length - 1 ? '15px' : '0' }}>
                <span style={{ color: '#00E5FF', fontWeight: 600, fontSize: '0.95rem', minWidth: '130px' }}>{skillBox.category}:</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {skillBox.items.map((tech, idx) => (
                    <span key={idx} className="tech-badge-item" style={{ background: 'rgba(255, 255, 255, 0.04)', border: '1px solid rgba(255, 255, 255, 0.06)', color: '#cbd5e1', padding: '4px 12px', borderRadius: '6px', fontSize: '0.85rem', cursor: 'default' }}>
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