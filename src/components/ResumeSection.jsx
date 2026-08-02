import React from 'react';

export default function ResumeSection() {
  return (
    <section id="resume" className="section" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

        {/* Upper Badge Info */}
        <div className="section-header center" style={{ marginBottom: '45px' }}>
          <span className="section-tag"><span className="tag-bracket">{'<'}</span>Resume<span className="tag-bracket">{' />'}</span></span>
          <h2 className="section-title">My Full CV</h2>
          <p className="section-lede">
            Get a detailed overview of my experience, education, and technical stack skills.
          </p>
        </div>

        {/* Main container */}
        <div className="glass-card" style={{
          width: '100%',
          maxWidth: '850px',
          borderRadius: 'var(--radius-lg)',
          padding: 'clamp(25px, 5vw, 50px) clamp(15px, 4vw, 40px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '35px',
        }}>

          {/* CV Document Frame Mockup */}
          <div style={{
            width: '100%',
            maxWidth: '280px',
            aspectRatio: '1 / 1.4',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '16px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}>
            {/* Top Decorative Gradient Accent Line */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'linear-gradient(to right, var(--accent-color), var(--primary-color))' }} />

            <span style={{ fontSize: '4rem', marginBottom: '12px' }}>📄</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--accent-color)', letterSpacing: '2px', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>CV PREVIEW</span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '5px' }}>PDF Format ready</span>
          </div>

          {/* Dynamic Bio Description */}
          <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 'clamp(1.3rem, 4vw, 1.6rem)', fontWeight: 700, color: 'var(--text-color)', margin: '0 0 10px 0' }}>
              Alamgeer — Frontend Developer
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', maxWidth: '550px', margin: '0 auto', lineHeight: '1.6' }}>
              Download my complete resume to explore my full academic background, technical skills toolkit, and structural web project experience.
            </p>
          </div>

          {/* Premium Call-to-Action */}
          <a href="#" download className="btn-premium" style={{ padding: '15px 40px' }}>
            <span style={{ fontSize: '1.1rem' }}>📥</span> Download Resume
          </a>

        </div>
      </div>
    </section>
  );
}
