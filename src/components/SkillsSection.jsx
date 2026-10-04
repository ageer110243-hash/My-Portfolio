import { techSkills, learningSkills } from '../data/portfolioData';

export default function SkillsSection({ showLearning = false }) {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-badge">My Skills</span>
          <h2 className="section-title">Tech I Work <span className="gradient-text">With</span></h2>
          <p className="section-subtitle">The tools and technologies I use to turn ideas into responsive, polished interfaces.</p>
        </div>

        <div className="skills-grid">
          {techSkills.map(({ name, level, icon: Icon, color }, idx) => (
            <div key={name} className="card card-hover skill-card" data-aos="fade-up" data-aos-delay={idx * 60}>
              <div className="skill-top">
                <div className="skill-name">
                  <span className="skill-icon"><Icon style={{ color }} /></span>
                  {name}
                </div>
                <span className="skill-level">{level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ width: `${level}%` }} />
              </div>
            </div>
          ))}
        </div>

        {showLearning && (
          <div className="learning-block" data-aos="fade-up">
            <h3 className="block-title" style={{ justifyContent: 'center' }}>Currently Learning</h3>
            <div className="chip-list">
              {learningSkills.map((skill) => (
                <span key={skill} className="chip">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
