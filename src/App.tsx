import { useState } from 'react';
import './App.css';

const services = [
  {
    icon: '◈',
    title: 'Business Websites',
    description:
      'Professional and responsive websites that establish your online presence and help customers connect with your business.',
    tags: ['React', 'Responsive', 'SEO'],
  },
  {
    icon: '⌘',
    title: 'React Web Applications',
    description:
      'Modern web applications with interactive dashboards, authentication and database integration.',
    tags: ['React', 'JavaScript', 'Supabase'],
  },
  {
    icon: '▣',
    title: 'Landing Pages',
    description:
      'Attractive landing pages designed to introduce your products, services and business.',
    tags: ['UI Design', 'Responsive', 'Performance'],
  },
  {
    icon: '▦',
    title: 'College Management Systems',
    description:
      'Digital solutions for academic administration, student records and faculty workflows.',
    tags: ['React', 'Database', 'Dashboards'],
  },
  {
    icon: '◷',
    title: 'Attendance Management',
    description:
      'Smart attendance solutions with organized records, reports and management dashboards.',
    tags: ['React', 'Supabase', 'Reports'],
  },
  {
    icon: '◇',
    title: 'E-commerce Websites',
    description:
      'Online shopping experiences with product catalogues, shopping carts and order management.',
    tags: ['React', 'Database', 'Integration'],
  },
  {
    icon: '⌘',
    title: 'Python Automation',
    description:
      'Automation solutions that reduce repetitive tasks and improve everyday workflows.',
    tags: ['Python', 'Automation', 'Scripts'],
  },
];

const projects = [
  {
    number: '01',
    title: 'WorkSphere',
    category: 'WORKSPACE MANAGEMENT',
    description:
      'A workspace management application concept for organizing projects, tasks and institutional workflows.',
    technologies: ['React', 'Supabase', 'Tailwind CSS'],
  },
  {
    number: '02',
    title: 'Attendance Tracker',
    category: 'EDUCATION TECHNOLOGY',
    description:
      'An attendance management project focused on maintaining records and presenting organized information.',
    technologies: ['JavaScript', 'Python', 'Database'],
  },
  {
    number: '03',
    title: 'Business Web Solutions',
    category: 'WEB DEVELOPMENT',
    description:
      'A demonstration concept showcasing responsive layouts and modern business website experiences.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
];

const process = [
  {
    number: '01',
    title: 'Discover',
    description: 'Understand your goals, requirements and audience.',
  },
  {
    number: '02',
    title: 'Plan',
    description: 'Define the project scope and technical approach.',
  },
  {
    number: '03',
    title: 'Develop',
    description: 'Build and test your digital solution.',
  },
  {
    number: '04',
    title: 'Deliver',
    description: 'Review, launch and hand over the agreed work.',
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Replace these with your real business contact details.
  const email = 'pgr.tech09@gmail.com';
  const whatsapp = '9866604959';

  const navItems = [
    ['Home', '#home'],
    ['Services', '#services'],
    ['Projects', '#projects'],
    ['About', '#about'],
    ['Contact', '#contact'],
  ];

  return (
    <div className="website">
      {/* ANNOUNCEMENT */}
      <div className="announcement">
        <span className="status-dot" />
        Digital solutions for growing businesses
      </div>

      {/* NAVIGATION */}
      <header className="header">
        <nav className="navbar container">
          <a href="#home" className="brand">
            <img
              src="https://raw.githubusercontent.com/pgrtech09/pgr-professional/main/public/pgr-logo.webp"
              alt="PGR Tech Logo"
              className="brand-logo"
            />
            <span className="brand-text">
              PGR<span className="brand-blue">.</span>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {navItems.map(([label, link]) => (
              <a key={label} href={link} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}

            <a
              href="#contact"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Let's Talk ↗
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section" id="home">
          <div className="hero-glow" />

          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow">
                <span className="status-dot" />
                INDEPENDENT DIGITAL DEVELOPMENT
              </div>

              <h1>
                Building Digital
                <br />
                Experiences That
                <br />
                <span className="gradient-text">Move Business Forward.</span>
              </h1>

              <p className="hero-description">
                We create modern websites, powerful web applications and
                intelligent automation solutions to help businesses grow
                digitally.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="button button-primary">
                  Start a Project ↗
                </a>

                <a href="#projects" className="button button-secondary">
                  Explore Our Work →
                </a>
              </div>

              <div className="hero-note">
                <span className="note-line" />
                Quality development. Thoughtful solutions. Reliable delivery.
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />

              <div className="visual-core">
                <div className="core-symbol">PGR</div>
                <span>DIGITAL SOLUTIONS</span>
              </div>

              <div className="float-card float-card-top">
                <span className="card-icon">⌘</span>
                <div>
                  <strong>Web Development</strong>
                  <small>Modern & Responsive</small>
                </div>
              </div>

              <div className="float-card float-card-bottom">
                <span className="card-icon">✧</span>
                <div>
                  <strong>Smart Solutions</strong>
                  <small>Built for real needs</small>
                </div>
              </div>
            </div>
          </div>

          <div className="hero-bottom container">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 / 05</span>
          </div>
        </section>

        {/* TECHNOLOGY */}
        <section className="trust-strip">
          <div className="container trust-content">
            <span>OUR TECHNOLOGY TOOLKIT</span>
            <div>HTML5</div>
            <div>CSS3</div>
            <div>JavaScript</div>
            <div>React</div>
            <div>Python</div>
            <div>Supabase</div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">WHAT WE DO</div>
                <h2>
                  Solutions built
                  <br />
                  <span className="gradient-text">around your goals.</span>
                </h2>
              </div>

              <p>
                From a first business website to a complete web application, we
                help turn ideas into practical digital solutions.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-top">
                    <span className="service-icon">{service.icon}</span>

                    <span className="service-number">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="tag-list">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a href="#contact" className="service-link">
                    Discuss this service <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SEO CONTENT */}
<section className="section seo-section" id="technology-solutions">
  <div className="container">
    <div className="section-heading">
      <div>
        <div className="eyebrow">WHAT WE DO</div>
        <h2>
          Technology that
          <br />
          <span className="gradient-text">moves businesses forward.</span>
        </h2>
      </div>
    </div>

    <p>
      PGR Technologies provides digital development services for businesses,
      startups and organizations in India and worldwide. We focus on building
      responsive websites, custom software applications and practical digital
      solutions that help businesses improve their online presence and workflows.
    </p>

    <h3>Website Development</h3>
    <p>
      We develop responsive, user-friendly websites for businesses, startups
      and organizations. Our web development services include business websites,
      landing pages, React applications and e-commerce websites.
    </p>

    <h3>Custom Software Development</h3>
    <p>
      We build software solutions based on business requirements, helping
      organizations manage information, simplify processes and improve productivity.
    </p>

    <h3>Artificial Intelligence Solutions</h3>
    <p>
      We explore AI-powered applications and automation solutions that can
      help businesses improve efficiency and simplify everyday tasks.
    </p>

    <h3>Digital Services and Automation</h3>
    <p>
      We provide digital solutions and Python-based automation to help reduce
      repetitive work and improve business workflows.
    </p>

    <h3>Our Mission</h3>
    <p>
      Our mission is to make useful technology accessible to businesses through
      reliable development, practical innovation and continuous improvement.
    </p>
  </div>
</section>
        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">SELECTED WORK</div>
                <h2>
                  Ideas into
                  <br />
                  <span className="gradient-text">digital products.</span>
                </h2>
              </div>

              <p>
                Explore project showcases and demonstrations representing our
                development capabilities.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-art">
                    <div className="art-window">
                      <div className="art-toolbar">
                        <i />
                        <i />
                        <i />
                        <span>PGR / {project.number}</span>
                      </div>

                      <div className="art-content">
                        <div className="art-sidebar">
                          <b />
                          <i />
                          <i />
                          <i />
                        </div>

                        <div className="art-main">
                          <b />

                          <div className="art-boxes">
                            <i />
                            <i />
                            <i />
                          </div>

                          <div className="art-chart" />
                        </div>
                      </div>
                    </div>

                    <span className="project-number">{project.number}</span>
                  </div>

                  <div className="project-info">
                    <span className="eyebrow">{project.category}</span>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <span className="project-status">Project showcase</span>
                  </div>
                </article>
              ))}
            </div>

            <p className="project-disclaimer">
              Project descriptions are showcases. Features and live availability
              should be verified before client presentation.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-square">
                <span className="about-big">PGR</span>
                <span className="about-small">PROFESSIONAL</span>
                <div className="about-decoration">✧</div>
              </div>
            </div>

            <div className="about-content">
              <div className="eyebrow">ABOUT PGR TECHNOLOGIES</div>

              <h2>
                Technology with
                <br />
                <span className="gradient-text">purpose and clarity.</span>
              </h2>

              <p>
                PGR Technologies is a digital development brand focused on
                building useful, accessible and thoughtfully designed software
                solutions.
              </p>

              <p>
                We work with modern web technologies to help businesses,
                entrepreneurs and institutions establish and improve their
                digital presence.
              </p>

              <div className="about-points">
                <div>
                  <span>✓</span> User-focused development
                </div>
                <div>
                  <span>✓</span> Responsive experiences
                </div>
                <div>
                  <span>✓</span> Clear communication
                </div>
                <div>
                  <span>✓</span> Practical technology
                </div>
              </div>

              <a href="#contact" className="button button-primary">
                Work With Us ↗
              </a>
            </div>
          </div>
        </section>

        {/* WORK PROCESS */}
        <section className="section process-section">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow">HOW WE WORK</div>

              <h2>
                Simple process.
                <br />
                <span className="gradient-text">Meaningful results.</span>
              </h2>
            </div>

            <div className="process-grid">
              {process.map((item) => (
                <article className="process-card" key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-card">
              <div className="contact-glow" />

              <div className="eyebrow">HAVE A PROJECT IN MIND?</div>

              <h2>
                Let's build something
                <br />
                <span className="gradient-text">great together.</span>
              </h2>

              <p>
                Tell us about your idea. Let's discuss how PGR Technologies can
                help turn it into a practical digital solution.
              </p>

              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    'Project Enquiry - PGR Technologies'
                  )}`}
                >
                  Email Us ↗
                </a>

                <a
                  className="button button-secondary"
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                    'Hello PGR Technologies, I would like to discuss a project.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp ↗
                </a>
              </div>

              <small>
                We welcome project enquiries from India and worldwide.
              </small>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container footer-main">
          <a href="#home" className="brand">
            <span className="brand-mark">P</span>

            <span className="brand-text">
              PGR<span className="brand-blue">.</span>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <p>Building useful digital experiences.</p>

          <a href="#home">Back to top ↑</a>
        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} PGR Technologies. All rights reserved.
          </span>

          <span>Designed with purpose.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
