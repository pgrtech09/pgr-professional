
import { useEffect } from 'react';
import './App.css';

const services = [
  {
    title: 'Business Websites',
    description:
      'Professional websites that introduce your business, showcase your services and help customers connect with you.',
  },
  {
    title: 'Responsive Website Design',
    description:
      'Websites designed to work smoothly across mobile phones, tablets and desktop screens.',
  },
  {
    title: 'React Website Development',
    description:
      'Modern React websites with interactive interfaces and reusable components.',
  },
  {
    title: 'Landing Page Development',
    description:
      'Focused landing pages that present your products, services and business information clearly.',
  },
  {
    title: 'E-commerce Websites',
    description:
      'Online shopping website development with product catalogues and shopping experiences.',
  },
  {
    title: 'Website Maintenance',
    description:
      'Website updates, improvements and technical support based on agreed requirements.',
  },
];

function WebsiteDevelopment() {
  const email = 'pgr.tech09@gmail.com';
  const whatsapp = '9866604959';

  useEffect(() => {
    const pageTitle =
      'Website Development Services in India | PGR Technologies';

    const description =
      'PGR Technologies offers business website development, responsive web design, React websites and landing pages for businesses in Karimnagar, Telangana and across India.';

    document.title = pageTitle;

    let metaDescription = document.querySelector(
      'meta[name="description"]'
    ) as HTMLMetaElement | null;

    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.name = 'description';
      document.head.appendChild(metaDescription);
    }

    metaDescription.content = description;

    let canonical = document.querySelector(
      'link[rel="canonical"]'
    ) as HTMLLinkElement | null;

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }

    canonical.href =
      'https://www.pgrtechnologies.in/website-development';

    return () => {
      document.title =
        'PGR Technologies | Web Development, Software & AI Solutions';

      if (metaDescription) {
        metaDescription.content =
          'PGR Technologies provides professional website development, custom software, AI solutions and digital services for businesses in India and worldwide.';
      }

      if (canonical) {
        canonical.href = 'https://www.pgrtechnologies.in/';
      }
    };
  }, []);

  return (
    <div className="website">
      <header className="header">
        <nav className="navbar container">
          <a href="/" className="brand">
            <img
              src="https://raw.githubusercontent.com/pgrtech09/pgr-professional/main/public/pgr-logo.webp"
              alt="PGR Technologies logo"
              className="brand-logo"
            />
            <span className="brand-text">
              PGR<span className="brand-blue">.</span>
              <small>TECHNOLOGIES</small>
            </span>
          </a>

          <a href="/#contact" className="nav-cta">
            Let's Talk ↗
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section">
          <div className="hero-glow" />
          <div className="container">
            <div className="hero-content">
              <div className="eyebrow">
                WEBSITE DEVELOPMENT SERVICES
              </div>

              <h1>
                Professional Website
                <br />
                Development for
                <br />
                <span className="gradient-text">
                  Growing Businesses.
                </span>
              </h1>

              <p className="hero-description">
                PGR Technologies provides modern website development
                services for businesses, startups and organizations.
                We build responsive, user-friendly websites that
                establish your online presence and help customers
                discover your services.
              </p>

              <div className="hero-actions">
                <a
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    'Website Development Enquiry - PGR Technologies'
                  )}`}
                  className="button button-primary"
                >
                  Request a Website ↗
                </a>

                <a
                  href="/#projects"
                  className="button button-secondary"
                >
                  Explore Projects →
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section">
          <div className="container">
            <div className="section-heading">
              <div>
                <div className="eyebrow">OUR SERVICES</div>
                <h2>
                  Website solutions
                  <br />
                  <span className="gradient-text">
                    for your business.
                  </span>
                </h2>
              </div>

              <p>
                From business websites to modern web applications,
                explore our website development services.
              </p>
            </div>

            <div className="services-grid">
              {services.map((service, index) => (
                <article className="service-card" key={service.title}>
                  <div className="service-top">
                    <span className="service-icon">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="service-number">
                      WEB DEVELOPMENT
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="#contact" className="service-link">
                    Discuss this service <span>↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section seo-section">
          <div className="container">
            <div className="eyebrow">WHY CHOOSE US</div>

            <h2>
              Building websites with
              <br />
              <span className="gradient-text">
                purpose and clarity.
              </span>
            </h2>

            <p>
              A professional website helps businesses present their
              services, share important information and build an
              online presence. PGR Technologies focuses on practical
              website development using modern web technologies.
            </p>

            <h3>Business Website Development</h3>
            <p>
              We create business websites that introduce your company,
              explain your services and provide customers with clear
              ways to contact you.
            </p>

            <h3>Responsive Website Design</h3>
            <p>
              Responsive design helps your website adapt to different
              screen sizes, providing a consistent experience across
              mobile phones, tablets and computers.
            </p>

            <h3>Modern Web Technologies</h3>
            <p>
              We work with technologies including HTML, CSS,
              JavaScript and React to build modern website experiences.
            </p>

            <h3>Website Development Across India</h3>
            <p>
              PGR Technologies welcomes website development enquiries
              from businesses, startups and organizations in
              Karimnagar, Telangana and across India.
            </p>
          </div>
        </section>

        <section className="section process-section">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow">OUR PROCESS</div>
              <h2>
                From idea to
                <br />
                <span className="gradient-text">
                  website launch.
                </span>
              </h2>
            </div>

            <div className="process-grid">
              {[
                ['01', 'Discuss', 'Understand your website requirements.'],
                ['02', 'Plan', 'Define the website structure and design.'],
                ['03', 'Develop', 'Build and test the website.'],
                ['04', 'Deliver', 'Review and launch the agreed website.'],
              ].map(([number, title, description]) => (
                <article className="process-card" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <div className="contact-card">
              <div className="contact-glow" />

              <div className="eyebrow">
                START YOUR WEBSITE PROJECT
              </div>

              <h2>
                Ready to build your
                <br />
                <span className="gradient-text">
                  online presence?
                </span>
              </h2>

              <p>
                Contact PGR Technologies to discuss your website
                requirements and project ideas.
              </p>

              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={`mailto:${email}?subject=${encodeURIComponent(
                    'Website Development Enquiry'
                  )}`}
                >
                  Email Us ↗
                </a>

                <a
                  className="button button-secondary"
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                    'Hello PGR Technologies, I am interested in website development.'
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp ↗
                </a>
              </div>

              <a href="/" className="service-link">
                ← Back to PGR Technologies
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} PGR Technologies.
            All rights reserved.
          </span>
          <a href="/">Main Website ↗</a>
        </div>
      </footer>
    </div>
  );
}

export default WebsiteDevelopment;
