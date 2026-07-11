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
        background: rgba(255, 255, 255, 0.04) !important;
        border-color: #8B5CF6 !important;
        box-shadow: 0 10px 25px rgba(139, 92, 246, 0.15) !important;
      }
      .soft-skill-badge {
        transition: all 0.3s ease;
      }
      .soft-skill-badge:hover {
        background: #00E5FF !important;
        border-color: #00E5FF !important;
        color: #000 !important;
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
    <div style={{ background: '#09061f', color: '#fff', minHeight: '100vh', paddingBottom: '80px', animation: 'fadeInUp 0.8s ease-out', overflowX: 'hidden' }}>
      
      {/* 💻 Main About Block Integration */}
      <AboutSection />

      {/* 📊 Additional Premium Academic Metrics Grid */}
      <div style={{ padding: '0 6%', maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Quick Stats Grid with dynamic card borders */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '20px', 
          marginBottom: '60px',
          background: 'rgba(255, 255, 255, 0.02)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '20px',
          padding: '40px 20px',
          textAlign: 'center'
        }}>
          {stats.map((stat, i) => (
            <div key={i}>
              <h3 style={{ fontSize: '2.5rem', color: '#00E5FF', fontWeight: 800, margin: '0 0 5px 0' }}>{stat.matrix}</h3>
              <p style={{ color: '#94A3B8', margin: 0, fontSize: '0.95rem' }}>{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Dynamic Responsive Split: Journey, Education & Roadmap */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '40px',
          alignItems: 'start'
        }}>
          
          {/* Left Column: Education Tracks & Soft Skills Info */}
          <div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '20px', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🎓 Education & Path
            </h3>
            <div className="about-interactive-card" style={{ background: 'rgba(255, 255, 255, 0.01)', border: '1px solid rgba(255, 255, 255, 0.05)', borderLeft: '4px solid #8B5CF6', padding: '24px', borderRadius: '0 16px 16px 0', marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 6px 0', color: '#fff', fontSize: '1.1rem' }}>Information Technology (IT) Student</h4>
              <p style={{ margin: '0 0 12px 0', color: '#8B5CF6', fontSize: '0.88rem', fontWeight: 600 }}>University Track</p>
              <p style={{ margin: 0, color: '#94A3B8', fontSize: '0.95rem', lineHeight: '1.6' }}>
                Gaining deep knowledge of Computer Networks, Data Structures, and Core Programming concepts to build optimized backend systems.
              </p>
            </div>
            
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '20px', marginTop: '35px', color: '#fff' }}>
              🌟 Soft Skills Focus
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {["Problem Solving", "Team Collaboration", "Adaptability", "Time Management", "Critical Thinking"].map((skill, idx) => (
                <span key={idx} className="soft-skill-badge" style={{ background: 'rgba(139, 92, 246, 0.08)', border: '1px solid rgba(139, 92, 246, 0.2)', color: '#C084FC', padding: '8px 16px', borderRadius: '20px', fontSize: '0.88rem', fontWeight: 500, cursor: 'default' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column: Roadmap Tracker cards */}
          <div>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '20px', color: '#fff', display: 'flex', alignItems: 'center', gap: '10px' }}>
              🗺️ Learning Roadmap
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {roadmap.map((step, index) => (
                <div key={index} className="about-interactive-card" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', borderRadius: '16px', padding: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '10px' }}>
                    <span style={{ fontSize: '0.75rem', background: '#00E5FF', color: '#000', padding: '3px 10px', borderRadius: '6px', fontWeight: 700 }}>{step.phase}</span>
                    <h5 style={{ margin: 0, color: '#fff', fontSize: '1.05rem', fontWeight: 600 }}>{step.title}</h5>
                  </div>
                  <p style={{ margin: 0, color: '#94A3B8', fontSize: '0.9rem', lineHeight: '1.5' }}>{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}