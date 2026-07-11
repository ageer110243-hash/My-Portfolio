import React from 'react';

export default function AboutSection() {
  const features = [
    { title: "Clean Code", desc: "Readable, scalable & maintainable", emoji: "💻", color: "rgba(0, 229, 255, 0.1)" },
    { title: "Fast Learner", desc: "Always exploring new tech", emoji: "🚀", color: "rgba(139, 92, 246, 0.1)" },
    { title: "Goal Driven", desc: "Focused on real results", emoji: "🎯", color: "rgba(0, 229, 255, 0.1)" },
    { title: "Passionate", desc: "I love what I build", emoji: "❤️", color: "rgba(139, 92, 246, 0.1)" },
    { title: "Creative", desc: "Design meets functionality", emoji: "💡", color: "rgba(0, 229, 255, 0.1)" },
    { title: "Lifelong Learner", desc: "Continuous improvement", emoji: "🎓", color: "rgba(139, 92, 246, 0.1)" },
  ];

  return (
    <section id="about" style={{ padding: '80px 6%', position: 'relative', zIndex: 1, minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      
      {/* Header Badge & Titles */}
      <div style={{ textAlign: 'center', marginBottom: '50px' }}>
        <span style={{ border: '1px solid rgba(0, 229, 255, 0.4)', background: 'rgba(0, 229, 255, 0.03)', color: '#00E5FF', padding: '6px 20px', borderRadius: '25px', fontSize: '0.75rem', textTransform: 'uppercase', fontWeight: 600, letterSpacing: '1.5px', display: 'inline-block' }}>
          About Me
        </span>
        <h2 style={{ fontSize: 'clamp(2.2rem, 5vw, 3.5rem)', fontWeight: 800, color: '#fff', marginTop: '15px', marginBottom: '10px', letterSpacing: '-0.5px' }}>
          Who I Am
        </h2>
        <p style={{ color: '#94A3B8', fontSize: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          A quick look at my journey, values, and what drives me every day.
        </p>
      </div>

      {/* Main Container: Flex/Grid Responsive Box */}
      <div style={{ 
        display: 'flex',
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '40px', 
        justifyContent: 'center',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        
        {/* Left Side: Text Bio (Takes full width on mobile, half on desktop) */}
        <div style={{ 
          flex: '1 1 450px', 
          display: 'flex', 
          flexDirection: 'column', 
          gap: '20px', 
          color: '#cbd5e1', 
          lineHeight: '1.8', 
          fontSize: '1.05rem' 
        }}>
          <p>
            My name is <strong style={{ color: '#fff', fontWeight: 700 }}>Alamgeer</strong>. I am a passionate Frontend Developer currently learning the MERN Stack, focused on creating responsive websites with beautiful user interfaces.
          </p>
          <p>
            I love solving coding challenges and continuously learning new technologies. My expertise includes HTML, CSS, Bootstrap, JavaScript, and React.js — with growing hands-on experience in modern web ecosystems.
          </p>
          <p style={{ borderLeft: '3px solid #00E5FF', paddingLeft: '15px', color: '#94A3B8', fontStyle: 'italic', marginTop: '10px' }}>
            "My future goal is to become a professional MERN Stack Developer and contribute to real-world projects in the software industry."
          </p>
        </div>

        {/* Right Side: Features Box (Responsive Cards Grid) */}
        <div style={{ 
          flex: '1 1 500px',
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', 
          gap: '20px',
          width: '100%'
        }}>
          {features.map((item, index) => (
            <div key={index} style={{ 
              background: 'rgba(255, 255, 255, 0.02)', 
              border: '1px solid rgba(255, 255, 255, 0.05)', 
              borderRadius: '16px', 
              padding: '24px', 
              display: 'flex', 
              alignItems: 'center', 
              gap: '16px', 
              backdropFilter: 'blur(8px)',
              transition: 'all 0.3s ease'
            }}>
              <div style={{ 
                width: '48px', 
                height: '48px', 
                background: item.color, 
                borderRadius: '12px', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                fontSize: '1.3rem', 
                flexShrink: 0 
              }}>
                {item.emoji}
              </div>
              <div>
                <h4 style={{ color: '#fff', fontWeight: 700, margin: '0 0 4px 0', fontSize: '1.05rem' }}>
                  {item.title}
                </h4>
                <p style={{ color: '#94A3B8', fontSize: '0.85rem', margin: 0, lineHeight: '1.4' }}>
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}