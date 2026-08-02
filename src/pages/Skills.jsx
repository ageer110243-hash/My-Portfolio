import React from 'react';
import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag"><span className="tag-bracket">{'<'}</span>Skills<span className="tag-bracket">{' />'}</span></span>
          <h2 className="section-title">Skill Ecosystem</h2>
          <p className="section-lede">A snapshot of the tools and languages I use to build responsive, production-ready interfaces.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '22px' }}>
          {skills.map((skill, idx) => (
            <div className="glass-card" key={idx} style={{ padding: '26px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                <h4 style={{ color: 'var(--text-color)', fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>{skill}</h4>
                <span className="chip">Core</span>
              </div>
              <div style={{ width: '100%', height: '5px', background: 'var(--border-color)', borderRadius: '10px', overflow: 'hidden' }}>
                <div style={{ width: '85%', height: '100%', background: 'linear-gradient(to right, var(--primary-color), var(--accent-color))' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
