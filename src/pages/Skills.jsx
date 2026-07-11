import React from 'react';
import { skills } from '../data/portfolioData';

export default function Skills() {
  return (
    <section style={{ padding: '120px 10% 60px', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '2.8rem', fontFamily: 'var(--font-heading)', color: '#fff', marginBottom: '20px' }}>
        Skill Ecosystem <span style={{ color: 'var(--primary-color)' }}>.</span>
      </h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '50px' }}>Comprehensive distribution matrix tracking proficiency layout calculations across multiple development parameters.</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '25px' }}>
        {skills.map((skill, idx) => (
          <div className="glass-card" key={idx} style={{ padding: '30px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
              <h4 style={{ color: '#fff', fontFamily: 'var(--font-heading)' }}>{skill}</h4>
              <span style={{ color: 'var(--primary-color)', fontSize: '0.85rem', fontWeight: 'bold' }}>Verified Core</span>
            </div>
            <div style={{ width: '100%', height: '5px', background: 'rgba(255,255,255,0.05)', borderRadius: '10px', overflow: 'hidden' }}>
              <div style={{ width: '85%', height: '100%', background: 'linear-gradient(to right, var(--primary-color), var(--secondary-color))' }} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}