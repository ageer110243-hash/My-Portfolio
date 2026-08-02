import React, { useEffect } from 'react';
import AboutSection from '../components/AboutSection';

export default function About() {
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .about-interactive-card {
        transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
      }
      .about-interactive-card:hover {
        transform: translateY(-6px) !important;
        border-color: var(--primary-color) !important;
        box-shadow: 0 14px 30px -14px rgba(var(--primary-rgb), 0.3) !important;
      }
      .soft-skill-badge {
        transition: all 0.3s ease;
      }
      .soft-skill-badge:hover {
        background: var(--accent-color) !important;
        border-color: var(--accent-color) !important;
        color: #fff !important;
        transform: scale(1.05);
      }
    `;
    document.head.appendChild(styleSheet);
    return () => document.head.removeChild(styleSheet);
  }, []);

  const stats = [
    { matrix: "100%", label: "Responsive Design" },
    { matrix: "MERN", label: "Stack Focus" },
    { matrix: "Hands-on", label: "Project Practice" }
  ];

  const roadmap = [
    { phase: "Phase 1", title: "Frontend Core", desc: "Mastered HTML, CSS, Bootstrap, and modern JavaScript." },
    { phase: "Phase 2", title: "React Ecosystem", desc: "Building dynamic SPAs with state management and API integration." },
    { phase: "Phase 3", title: "Backend & DB", desc: "Exploring Node.js, Express, and MongoDB for full-stack apps." }
  ];

  return (
    <div style={{ background: 'var(--bg-color)', color: 'var(--text-color)', minHeight: '100vh', paddingBottom: '80px', animation: 'fadeInUp 0.8s ease-out', overflowX: 'hidden' }}>

      {/* Main About Block */}
      <AboutSection />

      {/* Additional stats + roadmap */}
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>

        {/* Quick Stats */}
        <div className="glass-card" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '20px',
          marginBottom: '60px',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <h3 style={{ fontSize: '2.4rem', color: 'var(--accent-color)', fontWeight: 800, margin: '0 0 5px 0' }}>{stat.matrix}</h3>
              <p style={{ color: 'var(--text-muted)', margin: 0, fontSize: '0.95rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Education & Roadmap */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          alignItems: 'start',
          paddingBottom: '20px'
        }}>

          {/* Left Column: Education & Soft Skills */}
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🎓 Education &amp; Path
            </h3>
            <div className="about-interactive-card surface-panel" style={{ borderLeft: '4px solid var(--primary-color)', padding: '24px', borderRadius: '0 16px 16px 0', marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 6px 0', color: 'var(--text-color)', fontSize: '1.05rem' }}>Information Technology (IT) Student</h4>
              <p style={{ margin: '0 0 12px 0', color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: 600 }}>University Track</p>
              <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: '1.6' }}>
                Gaining deep knowledge of Computer Networks, Data Structures, and Core Programming concepts to build optimized backend systems.
              </p>
            </div>

            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', marginTop: '35px', color: 'var(--text-color)' }}>
              🌟 Soft Skills Focus
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {["Problem Solving", "Team Collaboration", "Adaptability", "Time Management", "Critical Thinking"].map((skill, idx) => (
                <span key={idx} className="soft-skill-badge" style={{ background: 'rgba(var(--primary-rgb), 0.08)', border: '1px solid rgba(var(--primary-rgb), 0.2)', color: 'var(--primary-color)', padding: '8px 16px', borderRadius: '20px', fontSize: '0.85rem', fontWeight: 500, cursor: 'default' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Roadmap */}
          <div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text-color)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🗺️ Learning Roadmap
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {roadmap.map((step, index) => (
                <div key={index} className="about-interactive-card glass-card" style={{ padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ fontSize: '0.72rem', background: 'var(--accent-color)', color: '#fff', padding: '3px 10px', borderRadius: '6px', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>{step.phase}</span>
                    <h5 style={{ margin: 0, color: 'var(--text-color)', fontSize: '1.02rem', fontWeight: 600 }}>{step.title}</h5>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
