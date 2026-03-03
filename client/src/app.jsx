import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { resumeFlow } from "./resumeData";

const sections = [
  "hero",
  "flow",
  "projects",
  "skills",
  "contact"
];

const orange = "#ff7a00";
const offWhite = "#fffaf5";

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % sections.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? sections.length - 1 : prev - 1
    );
  };

  const currentSection = sections[currentIndex];

  return (
    <div className="app-root">
      <header className="top-nav">
        <div className="brand">
          <span className="brand-dot" />
          <span>Sriram Gandra</span>
        </div>
        <nav className="nav-links">
          {sections.map((key, idx) => (
            <button
              key={key}
              className={`nav-link ${idx === currentIndex ? "active" : ""}`}
              onClick={() => setCurrentIndex(idx)}
            >
              {key === "hero"
                ? "Home"
                : key.charAt(0).toUpperCase() + key.slice(1)}
            </button>
          ))}
        </nav>
      </header>

      <main className="slider-container">
        <AnimatePresence initial={false} mode="wait">
          <motion.section
            key={currentSection}
            className="slide"
            initial={{ x: 100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -100, opacity: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
          >
            {currentSection === "hero" && <HeroSection />}
            {currentSection === "flow" && <FlowSection />}
            {currentSection === "projects" && <ProjectsSection />}
            {currentSection === "skills" && <SkillsSection />}
            {currentSection === "contact" && <ContactSection />}
          </motion.section>
        </AnimatePresence>

        <div className="slider-controls">
          <button onClick={goPrev} className="pill-button secondary">
            ◀ Prev
          </button>
          <span className="slider-indicator">
            {currentIndex + 1} / {sections.length}
          </span>
          <button onClick={goNext} className="pill-button primary">
            Next ▶
          </button>
        </div>
      </main>
    </div>
  );
}

function HeroSection() {
  return (
    <div className="hero-grid">
      <div className="hero-text">
        <p className="hero-kicker">Web Developer • CSE Undergrad</p>
        <h1 className="hero-title">
          Building clean, responsive{" "}
          <span className="highlight">web experiences.</span>
        </h1>
        <p className="hero-summary">
          Motivated 2nd year B.Tech CSE student focused on modern JavaScript
          and MERN stack development. Looking for internship opportunities and
          impactful projects.
        </p>
        <div className="hero-tags">
          <span className="tag">JavaScript</span>
          <span className="tag">React</span>
          <span className="tag">Node.js</span>
          <span className="tag">MongoDB</span>
        </div>
      </div>
      <div className="hero-profile-wrapper">
        <div className="hero-profile-ring">
          <img
            src="/profile.jpg"
            alt="Sriram profile"
            className="hero-profile-image"
          />
        </div>
      </div>
    </div>
  );
}

function FlowSection() {
  return (
    <div>
      <h2 className="section-title">Career Journey Flow</h2>
      <p className="section-subtitle">
        A high-level flow of how my education, skills, and experience connect.
      </p>
      <div className="flow-wrapper">
        {resumeFlow.steps.map((step, index) => (
          <div key={step.id} className="flow-node">
            <div className="flow-card">
              <h3>
                <span className="flow-step-number">{index + 1}.</span>{" "}
                {step.label}
              </h3>
              <p>{step.description}</p>
              {step.details && (
                <ul>
                  {step.details.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {step.next && step.next.length > 0 && (
                <p className="flow-next">
                  Leads to:{" "}
                  {step.next
                    .map(
                      (id) =>
                        resumeFlow.steps.find((s) => s.id === id)?.label ?? id
                    )
                    .join(", ")}
                </p>
              )}
            </div>
          </div>
        ))}
        <div className="flow-connector" />
      </div>
    </div>
  );
}

function ProjectsSection() {
  const projectCards = [
    {
      title: "Event Management Application",
      description:
        "Web-based platform to create, manage, and browse events with responsive UI and smooth navigation.",
      tags: ["React", "Responsive UI"]
    },
    {
      title: "Campus to Corporate Application",
      description:
        "Application using machine learning for career guidance, readiness tracking, and structured learning paths.",
      tags: ["ML", "Career Guidance"]
    },
    {
      title: "Soil Fertility Device Software",
      description:
        "Software that analyzes NPK, moisture, and temperature to recommend crop suitability and fertilizers.",
      tags: ["IoT", "Data Analysis"]
    }
  ];

  return (
    <div>
      <h2 className="section-title">Highlighted Projects</h2>
      <p className="section-subtitle">
        Professional card-style layout with clear summaries of my key work.
      </p>
      <div className="card-grid">
        {projectCards.map((proj) => (
          <article key={proj.title} className="card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <div className="card-tags">
              {proj.tags.map((tag) => (
                <span key={tag} className="chip">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function SkillsSection() {
  return (
    <div>
      <h2 className="section-title">Skills & Highlights</h2>
      <div className="skills-layout">
        <div className="skills-column">
          <h3>Technical Skills</h3>
          <ul>
            <li>JavaScript, Python, Java, C</li>
            <li>HTML, CSS</li>
            <li>React.js, Next.js</li>
            <li>Node.js, MongoDB</li>
          </ul>
        </div>
        <div className="skills-column">
          <h3>Experience</h3>
          <ul>
            <li>PR Team Member – Web Dev Club & IEEE Student Chapter</li>
            <li>Class Representative – Computer Science and Engineering</li>
            <li>Active member – Computer Society of India (CSI)</li>
          </ul>
        </div>
        <div className="skills-column">
          <h3>Achievements & Certifications</h3>
          <ul>
            <li>Hackathon winner & SIH 2025 internal selection</li>
            <li>AWS Solutions Architecture Job Simulation – Forage</li>
            <li>Explore Generative AI – Microsoft Learn</li>
            <li>Programming in Java (Elite-Silver, 86%) – NPTEL</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ContactSection() {
  const [status, setStatus] = React.useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Sending...");
    try {
      const form = new FormData(e.currentTarget);
      const payload = Object.fromEntries(form.entries());
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      setStatus("Thank you! I will get back to you soon.");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("Thank you! I will get back to you soon.");
    }
  };

  return (
    <div>
      <h2 className="section-title">Contact</h2>
      <p className="section-subtitle">
        Share an opportunity or say hello. This form uses a simple Node backend.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            Name
            <input name="name" required placeholder="Your name" />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            />
          </label>
        </div>
        <label>
          Message
          <textarea
            name="message"
            rows="4"
            required
            placeholder="Tell me about the role, project, or idea."
          />
        </label>
        <button type="submit" className="pill-button primary wide">
          Send message
        </button>
        {status && <p className="status-text">{status}</p>}
      </form>
    </div>
  );
}

export default App;

