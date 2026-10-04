import { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaGithub, FaLinkedin, FaPaperPlane } from 'react-icons/fa';
import { profile } from '../data/portfolioData';

const CONTACT_INFO = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: <FaEnvelope /> },
  { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, '')}`, icon: <FaPhone /> },
  { label: "Location", value: profile.location, icon: <FaMapMarkerAlt /> },
  { label: "GitHub", value: profile.githubLabel, href: profile.github, icon: <FaGithub /> },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin, icon: <FaLinkedin /> },
];

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function ContactSection() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Backend nahi hai, isliye user ka email app pre-filled message ke saath khul jata hai
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setForm(EMPTY_FORM);
  };

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-badge">Get In Touch</span>
          <h2 className="section-title">Let's Work <span className="gradient-text">Together</span></h2>
          <p className="section-subtitle">Have a project in mind or just want to say hi? My inbox is always open.</p>
        </div>

        <div className="contact-grid">
          <div className="card" data-aos="fade-right">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="c-name">Name</label>
                  <input id="c-name" name="name" className="input" placeholder="Your full name" value={form.name} onChange={handleChange} required />
                </div>
                <div className="field">
                  <label htmlFor="c-email">Email</label>
                  <input id="c-email" name="email" type="email" className="input" placeholder="your@email.com" value={form.email} onChange={handleChange} required />
                </div>
              </div>

              <div className="field">
                <label htmlFor="c-subject">Subject</label>
                <input id="c-subject" name="subject" className="input" placeholder="Project inquiry" value={form.subject} onChange={handleChange} />
              </div>

              <div className="field">
                <label htmlFor="c-message">Message</label>
                <textarea id="c-message" name="message" rows="5" className="input" placeholder="Tell me about your project..." value={form.message} onChange={handleChange} required />
              </div>

              <button type="submit" className="btn btn-primary btn-block">
                <FaPaperPlane /> Send Message
              </button>
              {sent && <p className="form-note">Thanks! Your email app should open with the message ready to send.</p>}
            </form>
          </div>

          <div className="info-list">
            {CONTACT_INFO.map((info, idx) => {
              const content = (
                <>
                  <span className="info-icon">{info.icon}</span>
                  <div style={{ minWidth: 0 }}>
                    <small>{info.label}</small>
                    <strong>{info.value}</strong>
                  </div>
                </>
              );
              return info.href ? (
                <a
                  key={info.label}
                  href={info.href}
                  className="card info-card"
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  data-aos="fade-left"
                  data-aos-delay={idx * 60}
                >
                  {content}
                </a>
              ) : (
                <div key={info.label} className="card info-card" data-aos="fade-left" data-aos-delay={idx * 60}>
                  {content}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
