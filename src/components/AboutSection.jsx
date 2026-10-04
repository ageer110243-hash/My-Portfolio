import { FaCode, FaBolt, FaBullseye, FaHeart, FaPalette, FaGraduationCap } from 'react-icons/fa';

const FEATURES = [
  { title: "Clean Code", desc: "Readable, scalable & maintainable", icon: <FaCode /> },
  { title: "Fast Learner", desc: "Always exploring new tech", icon: <FaBolt /> },
  { title: "Goal Driven", desc: "Focused on real results", icon: <FaBullseye /> },
  { title: "Passionate", desc: "I love what I build", icon: <FaHeart /> },
  { title: "Creative", desc: "Design meets functionality", icon: <FaPalette /> },
  { title: "Lifelong Learner", desc: "Continuous improvement", icon: <FaGraduationCap /> },
];

export default function AboutSection() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-badge">About Me</span>
          <h2 className="section-title">Who <span className="gradient-text">I Am</span></h2>
          <p className="section-subtitle">A quick look at my journey, values, and what drives me every day.</p>
        </div>

        <div className="about-grid">
          <div className="about-bio" data-aos="fade-right">
            <p>
              My name is <strong>Alamgeer</strong>. I am a passionate Frontend Developer currently learning the
              MERN Stack, focused on creating responsive websites with beautiful user interfaces.
            </p>
            <p>
              I love solving coding challenges and continuously learning new technologies. My expertise includes
              HTML, CSS, Bootstrap, JavaScript, and React.js — with growing hands-on experience in modern web ecosystems.
            </p>
            <p className="quote">
              "My future goal is to become a professional MERN Stack Developer and contribute to real-world
              projects in the software industry."
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((item, idx) => (
              <div key={item.title} className="card card-hover feature-card" data-aos="fade-up" data-aos-delay={idx * 50}>
                <span className="feature-icon">{item.icon}</span>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
