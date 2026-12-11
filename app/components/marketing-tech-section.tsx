"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    category: "Performance Marketing",
    platforms: [
      { name: "Google Ads", mark: "G", color: "#4285f4" },
      { name: "Meta Ads", mark: "M", color: "#1877f2" },
      { name: "Amazon Ads", mark: "A", color: "#f39a22" },
    ],
    title: "Turn ad spend into measurable growth.",
    description:
      "Reach the right audience through Google, Meta and Amazon advertising. Build campaigns focused on qualified leads, customer acquisition and better returns.",
  },
  {
    category: "SEO & AI Search",
    platforms: [
      { name: "Google Search Console", mark: "G", color: "#4285f4" },
      { name: "SEO", mark: "S", color: "#37a777" },
      { name: "GEO", mark: "G", color: "#7658d4" },
      { name: "AEO", mark: "A", color: "#e99838" },
    ],
    title: "Get discovered across search and AI.",
    description:
      "Improve your brand visibility through SEO and AI search optimization. Help potential customers discover your business through search engines and emerging AI platforms.",
  },
  {
    category: "Marketing Automation",
    platforms: [
      { name: "WhatsApp", mark: "W", color: "#22bd70" },
      { name: "Email", mark: "E", color: "#4888df" },
      { name: "SMS", mark: "S", color: "#875bd1" },
      { name: "AI Agents", mark: "AI", color: "#e09244" },
    ],
    title: "Make every follow-up count.",
    description:
      "Automate WhatsApp, email and SMS communication to nurture leads, improve engagement and reduce repetitive manual work.",
  },
  {
    category: "CRM & Lead Management",
    platforms: [
      { name: "PANDAeCE CRM", mark: "P", color: "#6654d9" },
      { name: "GoHighLevel", mark: "G", color: "#df694c" },
      { name: "HubSpot", mark: "H", color: "#f28a36" },
    ],
    title: "Every lead deserves a smarter journey.",
    description:
      "Bring customer data, conversations and sales pipelines together with CRM solutions that help your team manage and convert opportunities.",
  },
  {
    category: "Website & E-commerce",
    platforms: [
      { name: "WordPress", mark: "W", color: "#4187ad" },
      { name: "Shopify", mark: "S", color: "#77a943" },
      { name: "WooCommerce", mark: "WC", color: "#8b60b1" },
    ],
    title: "Build digital experiences that convert.",
    description:
      "Create high-performing websites, landing pages and e-commerce experiences designed to improve user journeys and generate more business.",
  },
  {
    category: "Tracking & Optimization",
    platforms: [
      { name: "Google Analytics 4", mark: "G", color: "#e9a43a" },
      { name: "Google Tag Manager", mark: "T", color: "#5584d5" },
      { name: "Meta Pixel", mark: "M", color: "#1877f2" },
    ],
    title: "Measure everything. Improve continuously.",
    description:
      "Track campaign performance, understand customer behaviour and optimize marketing activities using meaningful conversion and ROI data.",
  },
];

export default function MarketingTechSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const markersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const markers =
      markersRef.current?.querySelectorAll<HTMLElement>("[data-tech-stage]");
    if (!markers) return;

    let frame = 0;
    const updateActiveSlide = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focusY = window.innerHeight * 0.55;
        let nextSlide = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        markers.forEach((marker, index) => {
          const bounds = marker.getBoundingClientRect();
          const distance =
            focusY < bounds.top
              ? bounds.top - focusY
              : focusY > bounds.bottom
                ? focusY - bounds.bottom
                : Math.abs((bounds.top + bounds.bottom) / 2 - focusY);

          if (distance < closestDistance) {
            closestDistance = distance;
            nextSlide = index;
          }
        });

        setActiveSlide((currentSlide) =>
          currentSlide === nextSlide ? currentSlide : nextSlide,
        );
      });
    };

    window.addEventListener("scroll", updateActiveSlide, { passive: true });
    window.addEventListener("resize", updateActiveSlide);
    updateActiveSlide();

    return () => {
      window.removeEventListener("scroll", updateActiveSlide);
      window.removeEventListener("resize", updateActiveSlide);
      cancelAnimationFrame(frame);
    };
  }, []);

  const selectSlide = (index: number) => {
    setActiveSlide(index);
    markersRef.current
      ?.querySelector<HTMLElement>(`[data-tech-stage="${index}"]`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
  };

  return (
    <section
      className="marketing-tech"
      data-section-reveal=""
      aria-labelledby="marketing-tech-title"
    >
      <div className="marketing-tech__grid" aria-hidden="true" />
      <div className="marketing-tech__content">
        <header className="marketing-tech__intro">
          <p className="marketing-tech__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            OUR MARKETING TECHNOLOGY
          </p>
          <h2
            className="marketing-tech__title"
            data-heading-reveal=""
            id="marketing-tech-title"
          >
            The right technology.
            <br />
            <span>Smarter marketing.</span>
            <br />
            Stronger business growth.
          </h2>
          <p className="marketing-tech__description">
            Great marketing needs more than creative campaigns. We combine
            powerful advertising platforms, intelligent automation, CRM systems
            and conversion-focused technology to help businesses attract,
            engage and convert customers more effectively.
          </p>
        </header>

        <div className="tech-experience">
          <div className="tech-experience__panel">
            <div className="tech-deck" aria-label="Marketing technology categories">
              {slides.map((slide, index) => {
                const isActive = index === activeSlide;
                const isPrevious =
                  index === (activeSlide + slides.length - 1) % slides.length;
                const isNext = index === (activeSlide + 1) % slides.length;
                const layer = isActive
                  ? "active"
                  : isPrevious
                    ? "previous"
                    : isNext
                      ? "next"
                      : "hidden";

                return (
                  <article
                    aria-hidden={!isActive}
                    className={`tech-deck-card tech-deck-card--${index} tech-deck-card--${layer}`}
                    key={slide.category}
                  >
                    <div className="tech-deck-card__heading">
                      <span className="tech-deck-card__icon" aria-hidden="true">
                        {slide.platforms[0].mark}
                      </span>
                      <h3>{slide.category}</h3>
                    </div>
                    <ul className="tech-platforms">
                      {slide.platforms.map((platform) => (
                        <li className="tech-platform" key={platform.name}>
                          <span
                            className="tech-platform__mark"
                            style={{ backgroundColor: platform.color }}
                            aria-hidden="true"
                          >
                            {platform.mark}
                          </span>
                          <span>{platform.name}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="tech-deck-card__number" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </article>
                );
              })}
            </div>

            <div className="tech-copy" aria-live="polite">
              <div className="tech-copy__content" key={activeSlide}>
                <p className="tech-copy__index">
                  {String(activeSlide + 1).padStart(2, "0")} / 06 ·{" "}
                  {slides[activeSlide].category.toUpperCase()}
                </p>
                <h3 className="tech-copy__title">
                  {slides[activeSlide].title}
                </h3>
                <p className="tech-copy__description">
                  {slides[activeSlide].description}
                </p>
              </div>

              <nav className="tech-dots" aria-label="Technology categories">
                {slides.map((slide, index) => (
                  <button
                    aria-current={activeSlide === index ? "step" : undefined}
                    aria-label={`Show ${String(index + 1).padStart(2, "0")}: ${slide.category}`}
                    className={`tech-dots__dot${
                      activeSlide === index ? " is-active" : ""
                    }`}
                    key={slide.category}
                    onClick={() => selectSlide(index)}
                    type="button"
                  />
                ))}
              </nav>

              <a className="tech-copy__cta" href="#industries">
                Explore Our Digital Solutions <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="tech-experience__markers"
            ref={markersRef}
          >
            {slides.map((slide, index) => (
              <div
                className="tech-experience__marker"
                data-tech-stage={index}
                key={slide.category}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
