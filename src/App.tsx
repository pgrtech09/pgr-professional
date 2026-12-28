
import { useEffect, useState } from 'react';
import './App.css';
import WebsiteDevelopment from './WebsiteDevelopment';

type ServiceIconName =
  | 'globe'
  | 'code'
  | 'layout'
  | 'building'
  | 'calendar'
  | 'shopping'
  | 'automation';

type ProjectVisualName = 'workspace' | 'attendance' | 'business';

const logoUrl =
  'https://raw.githubusercontent.com/pgrtech09/pgr-professional/main/public/pgr-logo.webp';

const services: {
  icon: ServiceIconName;
  title: string;
  description: string;
  tags: string[];
}[] = [
  {
    icon: 'globe',
    title: 'Business Websites',
    description:
      'Professional and responsive websites that establish your online presence and help customers connect with your business.',
    tags: ['React', 'Responsive', 'SEO'],
  },
  {
    icon: 'code',
    title: 'React Web Applications',
    description:
      'Modern web applications with interactive dashboards, authentication and database integration.',
    tags: ['React', 'JavaScript', 'Supabase'],
  },
  {
    icon: 'layout',
    title: 'Landing Pages',
    description:
      'Attractive landing pages designed to introduce your products, services and business.',
    tags: ['UI Design', 'Responsive', 'Performance'],
  },
  {
    icon: 'building',
    title: 'College Management Systems',
    description:
      'Digital solutions for academic administration, student records and faculty workflows.',
    tags: ['React', 'Database', 'Dashboards'],
  },
  {
    icon: 'calendar',
    title: 'Attendance Management',
    description:
      'Smart attendance solutions with organized records, reports and management dashboards.',
    tags: ['React', 'Supabase', 'Reports'],
  },
  {
    icon: 'shopping',
    title: 'E-commerce Websites',
    description:
      'Online shopping experiences with product catalogues, shopping carts and order management.',
    tags: ['React', 'Database', 'Integration'],
  },
  {
    icon: 'automation',
    title: 'Python Automation',
    description:
      'Automation solutions that reduce repetitive tasks and improve everyday workflows.',
    tags: ['Python', 'Automation', 'Scripts'],
  },
];

const projects: {
  number: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  visual: ProjectVisualName;
}[] = [
  {
    number: '01',
    title: 'WorkSphere',
    category: 'WORKSPACE MANAGEMENT',
    description:
      'A workspace management application concept for organizing projects, tasks and institutional workflows.',
    technologies: ['React', 'Supabase', 'Tailwind CSS'],
    visual: 'workspace',
  },
  {
    number: '02',
    title: 'Attendance Tracker',
    category: 'EDUCATION TECHNOLOGY',
    description:
      'An attendance management project focused on maintaining records and presenting organized information.',
    technologies: ['JavaScript', 'Python', 'Database'],
    visual: 'attendance',
  },
  {
    number: '03',
    title: 'Business Web Solutions',
    category: 'WEB DEVELOPMENT',
    description:
      'A demonstration concept showcasing responsive layouts and modern business website experiences.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    visual: 'business',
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

const navItems = [
  ['Home', '#home'],
  ['Services', '#services'],
  ['Projects', '#projects'],
  ['About', '#about'],
  ['Contact', '#contact'],
];

function ServiceIcon({ name }: { name: ServiceIconName }) {
  const commonProps = {
    width: 27,
    height: 27,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.7,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true as const,
  };

  const icons = {
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a15 15 0 0 1 0 18" />
        <path d="M12 3a15 15 0 0 0 0 18" />
      </>
    ),
    code: (
      <>
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
        <path d="m14 5-4 14" />
      </>
    ),
    layout: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 9v12" />
      </>
    ),
    building: (
      <>
        <rect x="4" y="3" width="16" height="18" rx="1" />
        <path d="M9 21v-4h6v4M8 7h2m4 0h2M8 11h2m4 0h2" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
        <path d="m9 15 2 2 4-4" />
      </>
    ),
    shopping: (
      <>
        <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 2-1.6L21 8H6" />
        <circle cx="10" cy="20" r="1" />
        <circle cx="18" cy="20" r="1" />
      </>
    ),
    automation: (
      <>
        <path d="M12 3v3M12 18v3M3 12h3m12 0h3" />
        <path d="m5.6 5.6 2.1 2.1m8.6 8.6 2.1 2.1m0-12.8-2.1 2.1m-8.6 8.6-2.1 2.1" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
  };

  return <svg {...commonProps}>{icons[name]}</svg>;
}

function ProjectPreview({ visual }: { visual: ProjectVisualName }) {
  return (
    <div className={`project-art project-art--${visual}`}>
      <div className="art-window">
        <div className="art-toolbar">
          <i />
          <i />
          <i />
          <span>PGR / {visual.toUpperCase()}</span>
        </div>

        {visual === 'workspace' && (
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
        )}

        {visual === 'attendance' && (
          <div className="art-content attendance-preview">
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
              <div className="attendance-table">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        )}

        {visual === 'business' && (
          <div className="business-preview">
            <div className="business-preview-heading">
              <i />
              <i />
              <i />
            </div>
            <div className="business-preview-hero">
              <b />
              <span />
              <span />
              <i />
            </div>
            <div className="business-preview-cards">
              <i />
              <i />
              <i />
            </div>
          </div>
        )}
      </div>

      <span className="project-number">
        {visual === 'workspace'
          ? '01'
          : visual === 'attendance'
            ? '02'
            : '03'}
      </span>
    </div>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual hero-visual--devices">
      <div className="hero-visual-label">
        <span className="status-dot" />
        IDEAS INTO DIGITAL EXPERIENCES
      </div>

      <div className="device-stage">
        <div className="device-orbit device-orbit-one" />
        <div className="device-orbit device-orbit-two" />

        <div className="floating-tech-badge tech-badge-react">
          <span className="tech-badge-symbol">⚛</span>
          <span>React</span>
        </div>

        <div className="floating-tech-badge tech-badge-python">
          <span className="tech-badge-symbol">Py</span>
          <span>Python</span>
        </div>

        <div className="floating-tech-badge tech-badge-code">
          <span className="tech-badge-symbol">&lt;/&gt;</span>
          <span>Web apps</span>
        </div>

        <div className="device-laptop">
          <div className="laptop-screen">
            <div className="laptop-browser">
              <div className="browser-dots"><i /><i /><i /></div>
              <span>pgrtechnologies.in</span>
              <span className="browser-menu">•••</span>
            </div>
            <div className="laptop-site">
              <div className="laptop-site-nav">
                <img src={logoUrl} alt="" />
                <span>PGR TECHNOLOGIES</span>
                <small>HOME&nbsp;&nbsp; SERVICES&nbsp;&nbsp; WORK</small>
              </div>
              <div className="laptop-site-body">
                <div className="laptop-site-copy">
                  <small>TECHNOLOGY. DESIGN. PURPOSE.</small>
                  <strong>Ideas into<br /><em>digital reality.</em></strong>
                  <span>Websites · Applications · Smart solutions</span>
                  <b>LET'S BUILD SOMETHING ↗</b>
                </div>
                <div className="laptop-site-art">
                  <div className="site-art-ring" />
                  <div className="site-art-card">
                    <img src={logoUrl} alt="PGR" />
                    <strong>PGR</strong>
                    <small>DIGITAL SOLUTIONS</small>
                  </div>
                  <i className="site-art-spark spark-a" />
                  <i className="site-art-spark spark-b" />
                </div>
              </div>
              <div className="laptop-site-footer">
                <span>BUILT WITH PURPOSE</span>
                <span>01 / 04</span>
              </div>
            </div>
          </div>
          <div className="laptop-base"><span /></div>
        </div>

        <div className="device-phone">
          <div className="phone-speaker" />
          <div className="phone-screen">
            <img src={logoUrl} alt="PGR Technologies" />
            <small>PGR TECHNOLOGIES</small>
            <strong>Digital ideas.<br />Real solutions.</strong>
            <span>Websites · Apps · Automation</span>
            <b>Explore ↗</b>
            <div className="phone-mini-cards"><i /><i /><i /></div>
          </div>
        </div>

        <div className="device-tablet">
          <div className="tablet-screen">
            <div className="tablet-topline"><span /> PGR WORKSPACE</div>
            <div className="tablet-dashboard">
              <div className="tablet-sidebar"><i /><i /><i /><i /></div>
              <div className="tablet-content">
                <strong>Project overview</strong>
                <div className="tablet-metrics"><i /><i /><i /></div>
                <div className="tablet-chart"><span /><span /><span /><span /><span /><span /></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-visual-index">
        <span>01</span>
        <span className="hero-index-line" />
        <span>BUILD / CREATE / IMPROVE</span>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (window.location.pathname === '/website-development') {
      return;
    }

    if (!('IntersectionObserver' in window)) {
      return;
    }

    const elements = document.querySelectorAll(
      '.section-heading, .service-card, .project-card, .about-content, .process-card, .contact-card'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -35px 0px',
      }
    );

    elements.forEach((element) => {
      element.classList.add('reveal-ready');
      observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  if (window.location.pathname === '/website-development') {
    return <WebsiteDevelopment />;
  }

  const email = 'pgr.tech09@gmail.com';
  const whatsapp = '9866604959';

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
          <a
            href="#home"
            className="brand"
            onClick={() => setMenuOpen(false)}
          >
            <img
              src={logoUrl}
              alt="PGR Technologies logo"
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
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            type="button"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <div
            className={`nav-links ${menuOpen ? 'open' : ''}`}
            id="main-navigation"
          >
            {navItems.map(([label, link]) => (
              <a
                key={label}
                href={link}
                onClick={() => setMenuOpen(false)}
              >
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
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-glow" />
          <div className="hero-background-grid" />
          <div className="hero-background-orb" />

          <div className="container hero-grid">
            <div className="hero-content">
              <div className="eyebrow hero-eyebrow">
                <span className="status-dot" />
                INDEPENDENT DIGITAL DEVELOPMENT
              </div>

              <div className="hero-overline">
                TECHNOLOGY. DESIGN. PURPOSE.
              </div>

              <h1>
                We turn bold
                <br />
                ideas into
                <br />
                <span className="gradient-text">
                  digital reality.
                </span>
              </h1>

              <p className="hero-description">
                PGR Technologies builds modern websites, web applications
                and intelligent digital solutions that help businesses
                work smarter and move forward.
              </p>

              <div className="hero-actions">
                <a href="#contact" className="button button-primary">
                  Start a Project <span>↗</span>
                </a>

                <a href="#projects" className="button button-secondary">
                  Explore Our Work <span>→</span>
                </a>
              </div>

              <div className="hero-note">
                <span className="note-line" />
                Thoughtful design. Practical technology. Purposeful development.
              </div>

              <div className="hero-proof">
                <div>
                  <strong>01</strong>
                  <span>IDEA FIRST</span>
                </div>
                <span className="proof-divider" />
                <div>
                  <strong>02</strong>
                  <span>BUILT WITH CARE</span>
                </div>
                <span className="proof-divider" />
                <div>
                  <strong>03</strong>
                  <span>MADE TO WORK</span>
                </div>
              </div>
            </div>

            <HeroVisual />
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
                <div className="eyebrow">WHAT WE DO / 01</div>
                <h2>
                  Technology shaped
                  <br />
                  <span className="gradient-text">around your goals.</span>
                </h2>
              </div>

              <p>
                From a first business website to a complete web application,
                we help turn ideas into practical digital solutions.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-top">
                    <span className="service-icon">
                      <ServiceIcon name={service.icon} />
                    </span>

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
        <section
          className="section seo-section"
          id="technology-solutions"
        >
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">OUR APPROACH / 02</div>
                <h2>
                  Technology that
                  <br />
                  <span className="gradient-text">
                    moves businesses forward.
                  </span>
                </h2>
              </div>
            </div>

            <p>
              PGR Technologies provides digital development services for
              businesses, startups and organizations in India and worldwide.
              We focus on building responsive websites, custom software
              applications and practical digital solutions that help
              businesses improve their online presence and workflows.
            </p>

            <h3>Website Development</h3>
            <p>
              We develop responsive, user-friendly websites for businesses,
              startups and organizations. Our web development services include
              business websites, landing pages, React applications and
              e-commerce websites.
            </p>

            <h3>Custom Software Development</h3>
            <p>
              We build software solutions based on business requirements,
              helping organizations manage information, simplify processes
              and improve productivity.
            </p>

            <h3>Artificial Intelligence Solutions</h3>
            <p>
              We explore AI-powered applications and automation solutions
              that can help businesses improve efficiency and simplify
              everyday tasks.
            </p>

            <h3>Digital Services and Automation</h3>
            <p>
              We provide digital solutions and Python-based automation to
              help reduce repetitive work and improve business workflows.
            </p>

            <h3>Our Mission</h3>
            <p>
              Our mission is to make useful technology accessible to
              businesses through reliable development, practical innovation
              and continuous improvement.
            </p>
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">SELECTED WORK / 03</div>
                <h2>
                  Ideas into
                  <br />
                  <span className="gradient-text">digital products.</span>
                </h2>
              </div>

              <p>
                Explore project showcases and demonstrations representing
                our development capabilities.
              </p>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.number}
                >
                  <ProjectPreview visual={project.visual} />

                  <div className="project-info">
                    <span className="eyebrow">
                      {project.category}
                    </span>

                    <h3>{project.title}</h3>
                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <span className="project-status">
                      Project showcase
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <p className="project-disclaimer">
              Project descriptions are showcases. Features and live
              availability should be verified before client presentation.
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="container about-grid">
            <div className="about-visual">
              <div className="about-square">
                <span className="about-big">PGR</span>
                <span className="about-small">TECHNOLOGIES</span>
                <div className="about-decoration">✧</div>
              </div>
            </div>

            <div className="about-content">
              <div className="eyebrow">ABOUT PGR TECHNOLOGIES / 04</div>

              <h2>
                Technology with
                <br />
                <span className="gradient-text">
                  purpose and clarity.
                </span>
              </h2>

              <p>
                PGR Technologies is a digital development brand focused on
                building useful, accessible and thoughtfully designed
                software solutions.
              </p>

              <p>
                We work with modern web technologies to help businesses,
                entrepreneurs and institutions establish and improve their
                digital presence.
              </p>

              <div className="about-points">
                <div><span>✓</span> User-focused development</div>
                <div><span>✓</span> Responsive experiences</div>
                <div><span>✓</span> Clear communication</div>
                <div><span>✓</span> Practical technology</div>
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
              <div className="eyebrow">HOW WE WORK / 05</div>

              <h2>
                Clear process.
                <br />
                <span className="gradient-text">
                  Thoughtful execution.
                </span>
              </h2>
            </div>

            <div className="process-grid">
              {process.map((item) => (
                <article
                  className="process-card"
                  key={item.number}
                >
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
                Your next idea
                <br />
                <span className="gradient-text">
                  starts here.
                </span>
              </h2>

              <p>
                Tell us about your idea. Let's discuss how PGR Technologies
                can help turn it into a practical digital solution.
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
            <img
              src={logoUrl}
              alt="PGR Technologies logo"
              className="brand-logo"
            />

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
            © {new Date().getFullYear()} PGR Technologies. All rights
            reserved.
          </span>

          <span>Designed with purpose.</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
