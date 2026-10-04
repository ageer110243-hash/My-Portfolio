import { FaBullseye, FaUserGraduate } from 'react-icons/fa';
import ResumeSection from '../components/ResumeSection';

const SKILLS_SUMMARY = [
  { category: "Frontend", items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Bootstrap"] },
  { category: "Backend Learning", items: ["Node.js", "Express.js", "MongoDB", "MERN Stack Architecture"] },
  { category: "Core IT Concepts", items: ["Data Structures", "Computer Networks", "Python Foundations"] },
];

export default function Resume() {
  return (
    <>
      <ResumeSection />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="summary-grid">
            <div className="card card-hover" data-aos="fade-up">
              <h4><FaBullseye /> Career Objective</h4>
              <p>
                Motivated IT Student and Front-End/MERN Stack Developer aiming to secure an internship or
                freelance role to build high-performance web solutions.
              </p>
            </div>

            <div className="card card-hover" data-aos="fade-up" data-aos-delay="100">
              <h4><FaUserGraduate /> Education</h4>
              <h5>Information Technology Track</h5>
              <p className="meta">University Academic Level</p>
              <p>Focused on core computer networks setups, algorithmic implementations, and robust software logics.</p>
            </div>
          </div>

          <div className="card matrix" data-aos="fade-up">
            <h4>Technical Skillset Summary</h4>
            {SKILLS_SUMMARY.map((group) => (
              <div key={group.category} className="matrix-row">
                <span>{group.category}</span>
                <div className="chip-list">
                  {group.items.map((tech) => (
                    <span key={tech} className="chip">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
