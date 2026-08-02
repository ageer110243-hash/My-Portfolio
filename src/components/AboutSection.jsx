import React from 'react';

export default function AboutSection() {
  const features = [
    {
      title: "Clean Code",
      desc: "Readable, scalable & maintainable",
      accent: 'accent',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6"></polyline>
          <polyline points="8 6 2 12 8 18"></polyline>
        </svg>
      )
    },
    {
      title: "Fast Learner",
      desc: "Always exploring new tech",
      accent: 'primary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      )
    },
    {
      title: "Goal Driven",
      desc: "Focused on real results",
      accent: 'accent',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <circle cx="12" cy="12" r="6"></circle>
          <circle cx="12" cy="12" r="2"></circle>
        </svg>
      )
    },
    {
      title: "Passionate",
      desc: "I love what I build",
      accent: 'primary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      )
    },
    {
      title: "Creative",
      desc: "Design meets functionality",
      accent: 'accent',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22C17.52 22 22 17.52 22 12S17.52 2 12 2 2 6.48 2 12s4.52 10 10 10z"></path>
          <circle cx="7.5" cy="10.5" r="1.5" fill="currentColor"></circle>
          <circle cx="11.5" cy="7.5" r="1.5" fill="currentColor"></circle>
          <circle cx="16.5" cy="9.5" r="1.5" fill="currentColor"></circle>
          <circle cx="15.5" cy="14.5" r="1.5" fill="currentColor"></circle>
        </svg>
      )
    },
    {
      title: "Lifelong Learner",
      desc: "Continuous improvement",
      accent: 'primary',
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
          <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"></path>
        </svg>
      )
    },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header center">
          <span className="section-tag"><span className="tag-bracket">{'<'}</span>About<span className="tag-bracket">{' />'}</span></span>
          <h2 className="section-title">Who I Am</h2>
          <p className="section-lede">
            A quick look at my journey, values, and what drives me every day.
          </p>
        </div>

        {/* Main Container: responsive split */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: '40px',
          justifyContent: 'center',
          width: '100%'
        }}>

          {/* Left Side: Text Bio */}
          <div style={{
            flex: '1 1 450px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            color: 'var(--text-muted)',
            lineHeight: '1.8',
            fontSize: '1.05rem'
          }}>
            <p>
              My name is <strong style={{ color: 'var(--text-color)', fontWeight: 700 }}>Alamgeer</strong>. I am a passionate Frontend Developer currently learning the MERN Stack, focused on creating responsive websites with beautiful user interfaces.
            </p>
            <p>
              I love solving coding challenges and continuously learning new technologies. My expertise includes HTML, CSS, Bootstrap, JavaScript, and React.js — with growing hands-on experience in modern web ecosystems.
            </p>
            <p style={{ borderLeft: '3px solid var(--accent-color)', paddingLeft: '15px', color: 'var(--text-muted)', fontStyle: 'italic', marginTop: '10px' }}>
              "My future goal is to become a professional MERN Stack Developer and contribute to real-world projects in the software industry."
            </p>
          </div>

          {/* Right Side: Features Box (Responsive Cards Grid) */}
          <div style={{
            flex: '1 1 500px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '18px',
            width: '100%'
          }}>
            {features.map((item, index) => (
              <div key={index} className="glass-card" style={{
                padding: '22px',
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
              }}>
                <div style={{
                  width: '46px',
                  height: '46px',
                  background: `rgba(var(--${item.accent}-rgb), 0.1)`,
                  color: `var(--${item.accent}-color)`,
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  {item.icon}
                </div>
                <div>
                  <h4 style={{ color: 'var(--text-color)', fontWeight: 700, margin: '0 0 4px 0', fontSize: '1.02rem' }}>
                    {item.title}
                  </h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', margin: 0, lineHeight: '1.4' }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
