import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { projects } from '../data/portfolioData';

export default function ProductSection() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-badge">Portfolio</span>
          <h2 className="section-title">Recent <span className="gradient-text">Work</span></h2>
          <p className="section-subtitle">Explore my latest frontend and MERN creations.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, idx) => (
            <article
              key={project.id}
              className="card card-hover project-card"
              data-aos="fade-up"
              data-aos-delay={(idx % 3) * 80}
            >
              <div className="project-media">
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="project-index">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tags">
                  {project.tags.map((t) => (
                    <span key={t} className="tag">{t}</span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                      <FaGithub /> Code
                    </a>
                  )}
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm">
                    <FaExternalLinkAlt /> Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
