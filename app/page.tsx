import React from "react";
import { getAllProjects, getProfile, getSkills } from "@/lib/content";

const currentProjects = [
  {
    number: "04",
    title: "Robotic arm — CAD development",
    status: "IN DEVELOPMENT",
    description:
      "A mechanical assembly being developed in CAD. The model is still under design; detailed views and project documentation will be added as the work progresses.",
    note: "CAD assembly in progress",
  },
  {
    number: "05",
    title: "Spin-coating system",
    status: "PROTOTYPE BUILT",
    description:
      "A prototype spin-coating system developed around a motor-driven 100 mm wafer-like disc, with manual liquid dispensing and knob-based speed control. The OLED displays an approximate RPM value; it is not measured by an RPM sensor.",
    note: "Physical prototype · photo documentation",
    image: "/images/spin-coating-prototype.webp",
  },
];

export default async function HomePage() {
  const [projects, profile, skills] = await Promise.all([
    getAllProjects(),
    getProfile(),
    Promise.resolve(getSkills()),
  ]);

  return (
    <main className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Darshan S home">
          <span className="wordmark-mark">DS</span>
          <span>DARSHAN S <small>MECHANICAL ENGINEERING</small></span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#profile">Profile</a>
          <a href="#education">Education</a>
          <a href="#work">Engineering work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> MECHANICAL ENGINEERING · FIRST YEAR</p>
          <h1>Interested in the machines <em>behind</em> advanced manufacturing.</h1>
          <p className="hero-intro">
            I’m Darshan, a Mechanical Engineering student building a foundation in
            CAD, engineering graphics and manufacturing — with a clear interest
            in the equipment and precision systems used in semiconductor production.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#work">View engineering work <span>↗</span></a>
            <a className="text-link" href={profile.contact.github} target="_blank" rel="noreferrer">Open GitHub ↗</a>
          </div>
          <p className="hero-location">SNS College of Technology <span>·</span> Coimbatore, India</p>
        </div>

        <div className="hero-visual" aria-label="Abstract technical illustration of a precision mechanical stage">
          <div className="visual-topline"><span>MECHANICAL STUDIES</span><span>01 / 05</span></div>
          <svg className="stage-drawing" viewBox="0 0 520 420" role="img" aria-labelledby="stage-title">
            <title id="stage-title">Line drawing of a precision mechanical stage</title>
            <g fill="none" stroke="currentColor" strokeWidth="1.15">
              <path d="M74 286 L255 346 L445 276 L263 216 Z" />
              <path d="M74 286 L74 315 L255 378 L445 307 L445 276" />
              <path d="M255 346 L255 378" />
              <path d="M126 267 L260 312 L391 263" />
              <path d="M126 267 L126 225 L260 179 L391 225 L391 263" />
              <path d="M126 225 L260 270 L391 225" />
              <path d="M161 213 L260 179 L358 213 L260 247 Z" />
              <path d="M161 213 L161 190 L260 156 L358 190 L358 213" />
              <path d="M161 190 L260 224 L358 190" />
              <ellipse cx="260" cy="151" rx="112" ry="39" />
              <path d="M148 151 L148 137 C148 116 198 99 260 99 C322 99 372 116 372 137 L372 151" />
              <ellipse cx="260" cy="137" rx="112" ry="39" />
              <path d="M185 137 C185 120 219 107 260 107 C301 107 335 120 335 137" strokeDasharray="3 5" />
              <path d="M260 98 L260 53 M251 62 L260 53 L269 62" />
              <path d="M385 137 L431 137 M422 128 L431 137 L422 146" />
              <path d="M88 333 L88 361 L255 418 L430 354 L430 326" strokeDasharray="3 5" opacity=".5"/>
              <path d="M52 286 L52 315 M44 294 L52 286 L60 294" />
              <path d="M260 48 L260 35 M260 35 L243 35 M260 35 L277 35" />
              <path d="M148 88 L372 88" strokeDasharray="2 5" opacity=".55"/>
              <path d="M148 83 L148 93 M372 83 L372 93" opacity=".55"/>
            </g>
            <g fill="currentColor" fontSize="10" letterSpacing="1.6" opacity=".7">
              <text x="278" y="48">Z AXIS</text>
              <text x="438" y="141">X</text>
              <text x="35" y="283">Y</text>
              <text x="260" y="24" textAnchor="middle">PRECISION / MOTION / CONTROL</text>
              <text x="260" y="402" textAnchor="middle">CONCEPTUAL LINE STUDY</text>
            </g>
          </svg>
          <div className="visual-caption"><span>01 — MECHANICAL SYSTEMS</span><span>DESIGN INTEREST</span></div>
        </div>
      </section>

      <section className="intro-strip" id="profile">
        <div className="section-label"><span>01</span> PROFILE</div>
        <div className="intro-content">
          <h2>Learning mechanical engineering with a focus on how things are made.</h2>
          <p>
            I’m interested in manufacturing engineering because semiconductor
            production depends on highly complex equipment and carefully engineered
            mechanical systems. I want to understand how these machines are designed,
            assembled and improved — and build the skills to contribute to that work.
          </p>
        </div>
      </section>

      <section className="education-section section-block" id="education">
        <div className="section-label"><span>02</span> EDUCATION</div>
        <div className="education-content">
          <div>
            <h2>Bachelor of Engineering</h2>
            <p className="education-subtitle">Mechanical Engineering · First Year</p>
            <p className="education-school">SNS College of Technology, Coimbatore</p>
          </div>
          <div className="grade-block">
            <span className="grade-number">7.7</span>
            <span className="grade-caption">CURRENT CGPA</span>
          </div>
        </div>
      </section>

      <section className="work-section section-block" id="work">
        <div className="section-label"><span>03</span> ENGINEERING WORK</div>
        <div className="work-content">
          <div className="section-heading">
            <h2>Selected CAD work & projects</h2>
            <p>Models and drawings developed during my engineering learning. Work in progress is labelled clearly.</p>
          </div>

          <div className="project-grid project-grid-current">
            {currentProjects.map((project) => (
              <article className="project-card project-card-current" key={project.number}>
                {project.image ? (
                  <div className="project-photo">
                    <img src={project.image} alt="Physical spin-coating prototype with motor assembly and electronic control boards" />
                    <span className="photo-index">PROTOTYPE PHOTOGRAPH / 01</span>
                  </div>
                ) : (
                  <div className="project-placeholder">
                    <span className="placeholder-number">{project.number}</span>
                    <span className="placeholder-note">{project.note}</span>
                    <div className="placeholder-cross">＋</div>
                  </div>
                )}
                <div className="project-meta"><span>{project.status}</span><span>PERSONAL PROJECT</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>

          <div className="project-grid project-grid-cad">
            {projects.map((project, index) => (
              <article className="project-card project-card-cad" key={project.slug}>
                <a className="project-image" href={project.github || "#"} target={project.github ? "_blank" : undefined} rel={project.github ? "noreferrer" : undefined}>
                  <img src={project.thumbnail} alt={project.title + " CAD preview"} />
                  <span className="image-index">CAD STUDY / 0{index + 1}</span>
                </a>
                <div className="project-meta"><span>COMPLETED CAD STUDY</span><span>{project.tools.join(" · ")}</span></div>
                <h3>{project.title}</h3>
                <p>{project.rawContent.split("\n").find((line) => line.trim().length > 45) || "A component modelling and engineering drawing exercise."}</p>
                {project.github && <a className="project-link" href={project.github} target="_blank" rel="noreferrer">View project repository ↗</a>}
              </article>
            ))}
          </div>
          <p className="work-note">CAD studies document modelling and drawing practice only. Manufacturing, testing or performance validation is not claimed.</p>
        </div>
      </section>

      <section className="skills-section section-block" id="skills">
        <div className="section-label"><span>04</span> SKILLS & LEARNING</div>
        <div className="skills-content">
          <div className="section-heading">
            <h2>Tools I’m learning to use well.</h2>
            <p>Current abilities, stated plainly — with room to grow through projects and coursework.</p>
          </div>
          <div className="skills-list">
            {skills.map((group) => (
              <div className="skill-row" key={group.id}>
                <h3>{group.category}</h3>
                <div>
                  <p>{group.description}</p>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
          <div className="coursework">
            <span className="coursework-label">CURRENT COURSEWORK</span>
            <p>Mechanics <span>·</span> Manufacturing Technology</p>
          </div>
        </div>
      </section>

      <section className="contact-section section-block" id="contact">
        <div className="section-label"><span>05</span> CONTACT</div>
        <div className="contact-content">
          <div>
            <h2>Open to learning opportunities in manufacturing engineering.</h2>
            <p>I’m looking to learn from real engineering teams and contribute with curiosity, discipline and a growing mechanical foundation.</p>
          </div>
          <div className="contact-links">
            <a href={profile.contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href={profile.contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href={"mailto:" + profile.contact.email}>Email ↗</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>DARSHAN S / MECHANICAL ENGINEERING</span>
        <span>PORTFOLIO · 2026</span>
      </footer>
    </main>
  );
}
