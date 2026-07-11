import React from 'react';

export default function ResumeSection() {
  return (
    <section id="resume" style={{ padding: '80px 6%', color: '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      
      {/* Upper Badge Info */}
      <div style={{ textAlign: 'center', marginBottom: '45px' }}>
        <div style={{ display: 'inline-block', border: '1px solid rgba(0, 229, 255, 0.4)', background: 'rgba(0, 229, 255, 0.03)', color: '#00E5FF', padding: '6px 20px', borderRadius: '25px', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1.5px', marginBottom: '15px' }}>
          Resume
        </div>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, margin: '0 0 12px 0', color: '#fff', letterSpacing: '-0.5px' }}>
          My Full CV
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: '600px', margin: '0 auto', lineHeight: '1.5' }}>
          Get a detailed overview of my experience, education, and technical stack skills.
        </p>
      </div>

      {/* Main Glassmorphism Border Container */}
      <div style={{ 
        width: '100%', 
        maxWidth: '850px', 
        background: 'rgba(255, 255, 255, 0.02)', 
        border: '1px solid rgba(255, 255, 255, 0.06)', 
        borderRadius: '24px', 
        padding: 'clamp(25px, 5vw, 50px) clamp(15px, 4vw, 40px)', 
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        gap: '35px', 
        backdropFilter: 'blur(12px)', 
        boxShadow: '0 30px 60px rgba(0, 0, 0, 0.4)' 
      }}>
        
        {/* CV Premium Document Frame Mockup */}
        <div style={{ 
          width: '100%', 
          maxWidth: '280px', 
          aspectRatio: '1 / 1.4', 
          background: 'linear-gradient(145deg, #07051a, #0e0a2f)', 
          border: '1px solid rgba(0, 229, 255, 0.2)', 
          borderRadius: '16px', 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          position: 'relative', 
          overflow: 'hidden',
          boxShadow: 'inset 0 0 20px rgba(0,229,255,0.05), 0 15px 35px rgba(0,0,0,0.5)'
        }}>
          {/* Top Decorative Gradient Accent Line */}
          <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, #00E5FF, #8B5CF6)' }} />
          
          <span style={{ fontSize: '4rem', marginBottom: '12px', filter: 'drop-shadow(0 0 15px rgba(0,229,255,0.25))' }}>📄</span>
          <span style={{ fontSize: '0.8rem', color: '#00E5FF', letterSpacing: '2px', fontWeight: 600 }}>CV PREVIEW</span>
          <span style={{ fontSize: '0.7rem', color: '#94A3B8', marginTop: '5px' }}>PDF Format ready</span>
        </div>

        {/* Dynamic Bio Description */}
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: 700, color: '#fff', margin: '0 0 10px 0' }}>
            Alamgeer — Frontend Developer
          </h3>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', maxWidth: '550px', margin: '0 auto', lineHeight: '1.6' }}>
            Download my complete resume to explore my full academic background, technical skills toolkit, and structural web project experience.
          </p>
        </div>

        {/* Premium Call-to-Action Interactive Button */}
        <a 
          href="#" 
          download
          style={{ 
            textDecoration: 'none', 
            background: 'linear-gradient(135deg, #00E5FF, #8B5CF6)', 
            color: '#000', 
            padding: '15px 40px', 
            borderRadius: '50px', 
            fontWeight: 700, 
            fontSize: '1rem', 
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '10px', 
            cursor: 'pointer', 
            border: 'none', 
            boxShadow: '0 8px 25px rgba(0, 229, 255, 0.25)',
            transition: 'transform 0.2s ease, box-shadow 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = '0 12px 30px rgba(0, 229, 255, 0.4)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 229, 255, 0.25)';
          }}
        >
          <span style={{ fontSize: '1.1rem' }}>📥</span> Download Resume
        </a>

      </div>
    </section>
  );
}