import { useEffect, useState } from "react";

const projects = [
  {
    id: "01",
    title: "NOVA / AI",
    type: "Intelligence platform",
    year: "2026",
    description:
      "A collaborative workspace that turns unstructured research into clear, actionable intelligence.",
    tags: ["Product", "AI Systems", "Next.js"],
    tone: "acid",
  },
  {
    id: "02",
    title: "MOTION®",
    type: "Creative developer tools",
    year: "2025",
    description:
      "A browser-based motion studio making expressive animation accessible to every creative team.",
    tags: ["WebGL", "React", "Interaction"],
    tone: "blue",
  },
  {
    id: "03",
    title: "COMMON",
    type: "Social architecture",
    year: "2024",
    description:
      "A calm digital home for modern communities, built around real conversation rather than metrics.",
    tags: ["Strategy", "Full stack", "Brand"],
    tone: "orange",
  },
];

const capabilities = [
  ["01", "Creative direction", "Ideas that feel inevitable, not familiar."],
  ["02", "Digital products", "Thoughtful interfaces built for real people."],
  ["03", "Full-stack systems", "Resilient technology, from database to detail."],
  ["04", "Interactive worlds", "Motion and 3D that earn attention."],
];

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <span aria-hidden="true" className="arrow">
      {diagonal ? "↗" : "→"}
    </span>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kathmandu",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date()),
      );
    updateTime();
    const timer = window.setInterval(updateTime, 30_000);
    return () => window.clearInterval(timer);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a href="#top" className="brand" aria-label="Suman Maharjan, home">
          AM<span>®</span>
        </a>
        <div className="top-status">
          <span className="status-dot" />
          Available for select projects
        </div>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#work" onClick={closeMenu}>
            Work
          </a>
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact
          </a>
        </nav>
        <button
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-meta eyebrow">Independent creative developer</div>
          <h1>
            DIGITAL
            <span className="hero-line">
              <span className="orbit-mark" aria-hidden="true">
                <i />
              </span>
              EXPERIENCES
            </span>
            <span className="hero-line outline-line">FOR TOMORROW.</span>
          </h1>
          <div className="hero-footer">
            <p>
              I design and build ambitious digital products for people shaping
              what comes next.
            </p>
            <a className="circle-link" href="#work" aria-label="Explore selected work">
              <Arrow diagonal />
            </a>
          </div>
          <div className="scroll-cue">
            <span>Scroll to explore</span>
            <span className="scroll-line" />
          </div>
        </section>

        <section className="projects-section" id="work">
          <div className="section-heading">
            <p className="eyebrow">Selected work / 2023—25</p>
            <p className="count">03 PROJECTS</p>
          </div>
          <div className="projects">
            {projects.map((project) => (
              <article className="project" key={project.id}>
                <div className={`project-art ${project.tone}`}>
                  <div className="art-grid" />
                  {project.tone === "acid" && (
                    <>
                      <span className="nova-sphere" />
                      <span className="nova-type">NOVA</span>
                    </>
                  )}
                  {project.tone === "blue" && (
                    <>
                      <span className="motion-ring ring-one" />
                      <span className="motion-ring ring-two" />
                      <span className="motion-type">M</span>
                    </>
                  )}
                  {project.tone === "orange" && (
                    <>
                      <span className="common-card">BE<br />TOGETHER</span>
                      <span className="common-orb" />
                    </>
                  )}
                  <span className="project-index">/{project.id}</span>
                  <span className="view-project">
                    View project <Arrow diagonal />
                  </span>
                </div>
                <div className="project-copy">
                  <div>
                    <h2>{project.title}</h2>
                    <p>{project.type}</p>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-meta">
                    <span>{project.year}</span>
                    <span>{project.tags.join(" · ")}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <p className="eyebrow">What I do</p>
            <p className="count">BASED IN LONDON / WORKING GLOBALLY</p>
          </div>
          <div className="about-intro">
            <p className="about-kicker">DESIGN × CODE × CULTURE</p>
            <h2>
              ONE MIND.
              <br />
              <span>MANY MODES.</span>
            </h2>
            <p className="about-body">
              I work across disciplines to make technology feel more human.
              From first sketch to shipped system, I connect strategy, design,
              and engineering without the gaps.
            </p>
          </div>
          <div className="capabilities">
            {capabilities.map(([number, title, text]) => (
              <div className="capability" key={number}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Arrow diagonal />
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="eyebrow">Have an idea worth building?</p>
          <h2>
            LET&apos;S MAKE
            <br />
            IT <span>REAL.</span>
          </h2>
          <a className="contact-link" href="mailto:sumanmahrjn@gmail.com">
            sumanmahrjn@gmail.com <Arrow diagonal />
          </a>
          <div className="contact-orbit" aria-hidden="true">
            <span />
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-left">
          <span>© 2027 Suman Maharjan</span>
          <span>Kathmandu, {time} NST</span>
        </div>
        <div className="socials">
          <a href="#linkedin">LinkedIn ↗</a>
          <a href="#github">GitHub ↗</a>
          <a href="#instagram">Instagram ↗</a>
        </div>
        <a className="back-top" href="#top">
          Back to top ↑
        </a>
      </footer>
    </div>
  );
}
