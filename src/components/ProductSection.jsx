import React from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

export default function ProductSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag"><span className="tag-bracket">{'<'}</span>Projects<span className="tag-bracket">{' />'}</span></span>
          <h2 className="section-title">Recent Work</h2>
          <p className="section-lede">
            Explore my latest frontend and MERN creations.
          </p>
        </div>

        <div className="portfolio-grid">
          {projects.map((project, idx) => (
            <div
              key={project.id}
              className="glass-card project-card"
              data-aos="fade-up"
              data-aos-delay={idx * 80}
              style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', padding: 0, display: 'flex', flexDirection: 'column' }}
            >
              <div className="project-card-image-wrap">
                <img src={project.image} alt={project.title} className="project-card-image" />
              </div>
              <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ color: 'var(--text-color)', fontSize: '1.2rem', marginBottom: '10px' }}>{project.title}</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '16px' }}>{project.description}</p>
                </div>
                <div>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '18px', flexWrap: 'wrap' }}>
                    {project.tags.map((t, i) => (
                      <span key={i} className="chip">{t}</span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noreferrer"
                        style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-color)', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem', transition: '0.3s' }}
                        className="project-btn-outline"
                      >
                        <FaGithub /> Code
                      </a>
                    )}
                    <a
                      href={project.liveLink}
                      target="_blank"
                      rel="noreferrer"
                      style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))', color: '#fff', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: 600, fontSize: '0.85rem', transition: '0.3s' }}
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .project-card-image-wrap { width: 100%; height: 190px; overflow: hidden; background: var(--bg-secondary); }
        .project-card-image { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
        .project-card:hover .project-card-image { transform: scale(1.08); }
        .project-btn-outline:hover { border-color: var(--accent-color) !important; color: var(--accent-color) !important; }
      `}</style>
    </section>
  );
}
