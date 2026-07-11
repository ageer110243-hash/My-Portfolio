import React, { useState } from 'react';
import { projects as initialProjects } from '../data/portfolioData';

export default function Projects() {
  const [projectList, setProjectList] = useState(initialProjects);
  const [newProject, setNewProject] = useState({ title: '', description: '', tags: '', image: '', liveLink: '' });

  const handleUpload = (e) => {
    e.preventDefault();
    if(!newProject.title || !newProject.liveLink) return alert("Title aur Live Link zaroori hain!");
    
    // const createdProject = {
    //   id: Date.now(),
    //   title: newProject.title,
    //   description: newProject.description || "Project Description",
    //   tags: newProject.tags ? newProject.tags.split(',') : ["React"],
    //   image: newProject.image || "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500",
    //   liveLink: newProject.liveLink
    // };

    setProjectList([createdProject, ...projectList]);
    setNewProject({ title: '', description: '', tags: '', image: '', liveLink: '' });
  };

  return (
    <section style={{ padding: '120px 10% 60px', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '10px' }}>Recent Work</h2>
      <p style={{ color: 'var(--text-muted)', marginBottom: '40px' }}>Explore my latest frontend and MERN creations or upload a new one directly below!</p>

      {/* Upload Form Box */}
      {/* <div style={{ background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', padding: '30px', borderRadius: '12px', marginBottom: '50px' }}>
        <h3 style={{ color: '#fff', marginBottom: '20px', fontSize: '1.2rem' }}>➕ Upload / Add New Project</h3>
        <form onSubmit={handleUpload} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
          <input type="text" placeholder="Project Title" value={newProject.title} onChange={e=>setNewProject({...newProject, title: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: '#0a0d22', color: '#fff' }} />
          <input type="text" placeholder="Live Link URL" value={newProject.liveLink} onChange={e=>setNewProject({...newProject, liveLink: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: '#0a0d22', color: '#fff' }} />
          <input type="text" placeholder="Image URL (Unsplash/Imgur)" value={newProject.image} onChange={e=>setNewProject({...newProject, image: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: '#0a0d22', color: '#fff' }} />
          <input type="text" placeholder="Tags (e.g. React, Node, CSS)" value={newProject.tags} onChange={e=>setNewProject({...newProject, tags: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: '#0a0d22', color: '#fff' }} />
          <textarea placeholder="Description" value={newProject.description} onChange={e=>setNewProject({...newProject, description: e.target.value})} style={{ padding: '10px', borderRadius: '6px', border: '1px solid var(--glass-border)', background: '#0a0d22', color: '#fff', gridColumn: '1 / -1' }}></textarea>
          <button type="submit" style={{ gridColumn: '1 / -1', padding: '12px', background: 'var(--primary-color)', color: '#000', fontWeight: 'bold', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Add to Portfolio Grid</button>
        </form>
      </div> */}

      {/* Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
        {projectList.map((project) => (
          <div key={project.id} className="glass-card" style={{ borderRadius: '12px', overflow: 'hidden', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
            <img src={project.image} alt={project.title} style={{ width: '100%', height: '180px', objectFit: 'cover' }} />
            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: '#fff', fontSize: '1.25rem', marginBottom: '10px' }}>{project.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '15px' }}>{project.description}</p>
              </div>
              <div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '15px', flexWrap: 'wrap' }}>
                  {project.tags.map((t, i) => (
                    <span key={i} style={{ background: 'rgba(0,229,255,0.1)', color: 'var(--primary-color)', padding: '3px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>{t}</span>
                  ))}
                </div>
                <a href={project.liveLink} target="_blank" rel="noreferrer" style={{ display: 'block', textAlign: 'center', background: 'transparent', border: '1px solid var(--primary-color)', color: 'var(--primary-color)', padding: '10px', borderRadius: '6px', textDecoration: 'none', fontWeight: 600, fontSize: '0.9rem', transition: '0.3s' }}>
                  🚀 Launch Live Site
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}