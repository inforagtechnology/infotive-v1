import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import useLegacy from '../useLegacy.js';
import { COUNTRIES, COUNTRY_BY_SLUG } from '../data/countries.js';
import './CountryPage.css';

const sharedJs = [{ src: '/navbar.js' }];

export default function CountryPage({ slug }) {
  const country = COUNTRY_BY_SLUG[slug];

  useLegacy({
    title: country?.title || 'Global Locations | Infotive Solutions',
    css: ['/style.css', '/responsive.css', '/footer-page.css', '/navbar.css'],
    js: sharedJs,
  });

  useEffect(() => {
    if (!country?.description) return;
    let tag = document.querySelector('meta[name="description"]');
    if (!tag) {
      tag = document.createElement('meta');
      tag.name = 'description';
      document.head.appendChild(tag);
    }
    tag.content = country.description;
  }, [country]);

  if (!country) return null;

  const otherCountries = COUNTRIES.filter((c) => c.slug !== country.slug);

  return (
    <div className="cp-page">
      <div id="navbar-container" style={{ zIndex: 9999, position: 'relative' }}>
        <Navbar />
      </div>

      {/* Hero */}
      <section className="cp-hero">
        <div className="cp-hero-top">
          <nav className="cp-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/contact-page">Locations</Link>
            <span>/</span>
            <span>{country.name}</span>
          </nav>
          <span className="cp-pill">
            <img src={country.flag} alt={`${country.name} flag`} />
            {country.badge}
          </span>
        </div>

        <div className="cp-hero-grid">
          <div>
            <h1>{country.heroHeading}</h1>
            <p className="cp-hero-lead">{country.heroLead}</p>
            <div className="cp-actions">
              <Link to="/contact-page" className="cp-btn cp-btn-primary">
                Start a project <i className="bi bi-arrow-right" />
              </Link>
              <Link to="/cases" className="cp-btn cp-btn-ghost">
                View our cases
              </Link>
            </div>
          </div>

          <aside className="cp-office-card" aria-label={`${country.name} presence details`}>
            <div className="cp-office-head">
              <img src={country.flag} alt={`${country.name} flag`} className="cp-office-flag" />
              <div>
                <h2>{country.name}</h2>
                <p>
                  {country.city} • {country.region}
                </p>
              </div>
            </div>
            <div className="cp-office-rows">
              <div className="cp-office-row">
                <span>City Hub</span>
                <span>{country.city}</span>
              </div>
              <div className="cp-office-row">
                <span>Time Zone</span>
                <span>{country.timezone}</span>
              </div>
              <div className="cp-office-row">
                <span>Collaboration</span>
                <span>{country.workingWindow}</span>
              </div>
              <div className="cp-office-row">
                <span>Direct Email</span>
                <a href="mailto:infotivesolutions@gmail.com">infotivesolutions@gmail.com</a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Overview & Highlights */}
      <section className="cp-section">
        <p className="cp-eyebrow">{country.introEyebrow}</p>
        <h2 className="cp-heading">{country.introHeading}</h2>
        <p className="cp-subtext">{country.introText}</p>

        <div className="cp-stats">
          {country.highlights.map((item) => (
            <div key={item.label} className="cp-stat-card">
              <p className="cp-stat-label">{item.label}</p>
              <p className="cp-stat-value">{item.value}</p>
              <p className="cp-stat-detail">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="cp-section cp-section-alt">
        <p className="cp-eyebrow">What we specialize in</p>
        <h2 className="cp-heading">AI Automation, Web, Marketing &amp; Video for {country.name}</h2>
        <div className="cp-cards-grid">
          {country.services.map((service) => (
            <Link key={service.title} to={service.to} className="cp-service-card">
              <div>
                {service.icon && (
                  <span className="cp-service-icon" aria-hidden="true">
                    <i className={`bi ${service.icon}`} />
                  </span>
                )}
                <h3>{service.title}</h3>
                <p>{service.text}</p>
              </div>
              <span className="cp-card-link">
                {service.cta || 'Explore service'} <i className="bi bi-arrow-right" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Industries */}
      <section className="cp-section">
        <p className="cp-eyebrow">Key industries</p>
        <h2 className="cp-heading">Domains where we deliver measurable impact</h2>
        <div className="cp-industries-grid">
          {country.industries.map((industry) => (
            <Link key={industry.name} to={industry.to} className="cp-industry-card">
              <div>
                <h3>{industry.name}</h3>
                <p>{industry.text}</p>
              </div>
              <span className="cp-card-link">
                Learn more <i className="bi bi-arrow-up-right" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="cp-why-band">
        <p className="cp-eyebrow">Why Infotive Solutions</p>
        <h2 className="cp-heading">How we work with clients in {country.name}</h2>
        <div className="cp-why-grid">
          {country.whyPoints.map((point, index) => (
            <div key={point.title} className="cp-why-card">
              <span className="cp-why-num">0{index + 1}</span>
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="cp-section">
        <p className="cp-eyebrow">FAQ</p>
        <h2 className="cp-heading">Common questions from {country.name} partners</h2>
        <div className="cp-faq-list">
          {country.faqs.map((item) => (
            <details key={item.q} className="cp-faq-item">
              <summary>
                <span>{item.q}</span>
                <i className="bi bi-plus-lg" />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Other Target Countries */}
      <section className="cp-section cp-section-alt">
        <p className="cp-eyebrow">Global presence</p>
        <h2 className="cp-heading">Explore our other target locations</h2>
        <div className="cp-other-grid">
          {otherCountries.map((other) => (
            <Link key={other.slug} to={other.path} className="cp-other-card">
              <img src={other.flag} alt={`${other.name} flag`} />
              <div className="cp-other-meta">
                <strong>{other.name}</strong>
                <span>{other.city}</span>
              </div>
              <i className="bi bi-arrow-right-short" />
            </Link>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <div className="cp-cta-wrap">
        <div className="cp-cta-box">
          <div>
            <h2>{country.ctaHeading}</h2>
            <p>{country.ctaText}</p>
          </div>
          <Link to="/contact-page" className="cp-btn cp-btn-primary">
            Get in touch <i className="bi bi-arrow-right" />
          </Link>
        </div>
      </div>
    </div>
  );
}
