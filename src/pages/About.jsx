import { FaUserGraduate, FaStar, FaRoute } from 'react-icons/fa';
import AboutSection from '../components/AboutSection';

const STATS = [
  { value: "100%", label: "Responsive Design" },
  { value: "MERN", label: "Stack Focus" },
  { value: "Hands-on", label: "Project Practice" },
];

const ROADMAP = [
  { phase: "Phase 1", title: "Frontend Core", desc: "Mastered HTML, CSS, Bootstrap, and modern JavaScript." },
  { phase: "Phase 2", title: "React Ecosystem", desc: "Building dynamic SPAs with state management and API integration." },
  { phase: "Phase 3", title: "Backend & DB", desc: "Exploring Node.js, Express, and MongoDB for full-stack apps." },
];

const SOFT_SKILLS = ["Problem Solving", "Team Collaboration", "Adaptability", "Time Management", "Critical Thinking"];

export default function About() {
  return (
    <>
      <AboutSection />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="card stats-strip" data-aos="fade-up">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <h3 className="gradient-text">{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>

          <div className="two-col">
            <div data-aos="fade-up">
              <h3 className="block-title"><FaUserGraduate /> Education & Path</h3>
              <div className="card edu-card">
                <h4>Information Technology (IT) Student</h4>
                <p className="meta">University Track</p>
                <p>
                  Gaining deep knowledge of Computer Networks, Data Structures, and Core Programming concepts
                  to build optimized backend systems.
                </p>
              </div>

              <h3 className="block-title"><FaStar /> Soft Skills Focus</h3>
              <div className="chip-list">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
              </div>
            </div>

            <div data-aos="fade-up" data-aos-delay="100">
              <h3 className="block-title"><FaRoute /> Learning Roadmap</h3>
              <div className="timeline">
                {ROADMAP.map((step) => (
                  <div key={step.phase} className="timeline-item">
                    <span className="timeline-dot" />
                    <div className="card card-hover">
                      <div className="timeline-head">
                        <span className="phase-badge">{step.phase}</span>
                        <h5>{step.title}</h5>
                      </div>
                      <p>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
