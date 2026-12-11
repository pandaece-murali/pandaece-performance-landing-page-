import FunnelSection from "./components/funnel-section";
import IndustriesSection from "./components/industries-section";
import MarketingTechSection from "./components/marketing-tech-section";
import AIPlatformSection from "./components/ai-platform-section";
import HeadingRevealObserver from "./components/heading-reveal-observer";
import HeroStarfield from "./components/hero-starfield";
import FAQSection from "./components/faq-section";
import { SiteFooter, SiteHeader } from "./components/site-chrome";

const particles = Array.from({ length: 42 }, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  top: `${25 + ((index * 31 + 9) % 75)}%`,
  delay: `${-((index * 7) % 19)}s`,
  duration: `${12 + ((index * 11) % 17)}s`,
  size: index % 8 === 0 ? "4px" : index % 3 === 0 ? "3px" : "2px",
}));

const highlights = [
  { value: "360°", label: "DIGITAL GROWTH" },
  { value: "Ads", label: "GOOGLE & META" },
  { value: "CRM", label: "LEAD AUTOMATION" },
  { value: "ROI", label: "PERFORMANCE FOCUSED" },
];

const services = [
  "GOOGLE ADS",
  "META ADS",
  "SEO",
  "LEAD GENERATION",
  "CRM AUTOMATION",
  "WHATSAPP MARKETING",
  "CONVERSION TRACKING",
  "LANDING PAGE OPTIMIZATION",
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <HeadingRevealObserver />
      <main className="hero" id="top">
        <div className="hero__grid" aria-hidden="true" />
        <div className="hero__glow" aria-hidden="true" />
        <HeroStarfield />
        <div className="hero__particles" aria-hidden="true">
          {particles.map((particle, index) => (
            <span
              className={`hero__particle${index % 4 === 0 ? " hero__particle--muted" : ""}`}
              key={index}
              style={{
                left: particle.left,
                top: particle.top,
                animationDelay: particle.delay,
                animationDuration: particle.duration,
                width: particle.size,
                height: particle.size,
              }}
            />
          ))}
        </div>

        <section className="hero__content" aria-labelledby="hero-title">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            PERFORMANCE MARKETING AGENCY · PANDAeCE · INDIA
          </p>

          <h1
            className="hero__title"
            data-heading-reveal=""
            id="hero-title"
          >
            Your growth deserves
            <br />
            more than just
            <br />
            <span>another ad campaign.</span>
          </h1>

          <p className="hero__description">
            We bring paid advertising, smart targeting, conversion-focused
            experiences and marketing automation together to attract the right
            customers, capture more leads and turn opportunities into business
            growth.
          </p>

          <div className="hero__actions">
            <a className="hero__button hero__button--primary" href="#contact">
              Get a Free Growth Audit <span aria-hidden="true">→</span>
            </a>
            <a className="hero__button hero__button--secondary" href="#funnel-title">
              How We Work <span aria-hidden="true">↗</span>
            </a>
            <a
              className="hero__button hero__button--secondary hero__button--whatsapp"
              href="https://wa.me/919619401662"
              target="_blank"
              rel="noreferrer"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z" />
                <path d="M9 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.4 0 .6.4.7 1.1 1.3 1.8 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .4-.2 1.2-.7 1.5-.5.4-1.1.6-1.8.4-.7-.2-1.6-.5-2.7-1.4a10 10 0 0 1-2.3-2.6c-.7-1.1-.9-2-.8-2.6.1-.4.4-.7.8-.7Z" />
              </svg>
              WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </div>
        </section>
      </main>

      <a
        className="site-whatsapp-float"
        href="https://wa.me/919619401662"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9a8.4 8.4 0 1 1 16.2-3.8Z" />
          <path d="M9 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .5l-.5.7c-.2.2-.2.4 0 .6.4.7 1.1 1.3 1.8 1.7.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.2.3.4 0 .4-.2 1.2-.7 1.5-.5.4-1.1.6-1.8.4-.7-.2-1.6-.5-2.7-1.4a10 10 0 0 1-2.3-2.6c-.7-1.1-.9-2-.8-2.6.1-.4.4-.7.8-.7Z" />
        </svg>
      </a>

      <section
        className="proof"
        data-section-reveal=""
        aria-label="Growth highlights and services"
      >
        <div className="proof__grid" aria-hidden="true" />
        <div className="proof__content">
          <div className="proof__stats">
            {highlights.map((highlight) => (
              <div className="proof__stat" key={highlight.value}>
                <p className="proof__value">{highlight.value}</p>
                <p className="proof__label">{highlight.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="services-ticker">
          <div className="services-ticker__track">
            {[0, 1].map((copy) => (
              <ul
                className="services-ticker__group"
                key={copy}
                aria-hidden={copy === 1}
              >
                {services.map((service) => (
                  <li className="services-ticker__item" key={service}>
                    {service}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      <FunnelSection />
      <IndustriesSection />
      <MarketingTechSection />
      <AIPlatformSection />
      <FAQSection />
      <SiteFooter />
    </>
  );
}
