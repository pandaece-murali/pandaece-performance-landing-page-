"use client";

import { useEffect, useRef, useState } from "react";

const platforms = [
  { name: "ChatGPT", detail: "AI Assistance", mark: "AI" },
  { name: "Google Ads", detail: "Paid Advertising", mark: "G" },
  { name: "Meta Ads", detail: "Social Campaigns", mark: "M" },
  { name: "WhatsApp", detail: "Customer Communication", mark: "W" },
  { name: "n8n", detail: "Workflow Automation", mark: "n8n" },
  { name: "Google Analytics", detail: "Performance Tracking", mark: "GA" },
];

const features = [
  "Lead & Contact Management",
  "Sales Pipeline",
  "Conversations & WhatsApp",
  "Website & Landing Pages",
  "Appointment Booking",
  "Payments & Invoicing",
  "Marketing Automation",
  "Analytics & Reporting",
];

export default function AIPlatformSection() {
  const markersRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const [activePlatform, setActivePlatform] = useState(0);

  useEffect(() => {
    const markers =
      markersRef.current?.querySelectorAll<HTMLElement>("[data-platform-step]");
    if (!markers?.length) return;

    let frame = 0;
    const updateOrbit = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const firstMarker = markers[0].getBoundingClientRect();
        const markerHeight = markers[0].getBoundingClientRect().height;
        if (markerHeight <= 0) return;

        const progress = Math.max(
          0,
          Math.min(
            platforms.length,
            (window.innerHeight * 0.5 - firstMarker.top) / markerHeight,
          ),
        );
        const nextPlatform = Math.min(
          platforms.length - 1,
          Math.floor(progress),
        );
        const rotation = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches
          ? 0
          : progress * 60;

        orbitRef.current?.style.setProperty(
          "--orbit-angle",
          `${rotation}deg`,
        );
        orbitRef.current?.style.setProperty(
          "--orbit-counter-angle",
          `${-rotation}deg`,
        );
        setActivePlatform((currentPlatform) =>
          currentPlatform === nextPlatform
            ? currentPlatform
            : nextPlatform,
        );
      });
    };

    window.addEventListener("scroll", updateOrbit, { passive: true });
    window.addEventListener("resize", updateOrbit);
    updateOrbit();

    return () => {
      window.removeEventListener("scroll", updateOrbit);
      window.removeEventListener("resize", updateOrbit);
      cancelAnimationFrame(frame);
    };
  }, []);

  const selectPlatform = (index: number) => {
    setActivePlatform(index);
    markersRef.current
      ?.querySelector<HTMLElement>(`[data-platform-step="${index}"]`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "center",
      });
  };

  return (
    <section
      className="ai-platform"
      data-section-reveal=""
      aria-labelledby="ai-platform-title"
    >
      <div className="ai-platform__grid" aria-hidden="true" />
      <div className="ai-platform__content">
        <header className="ai-platform__intro">
          <p className="ai-platform__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            AI & TECHNOLOGY · ONE CONNECTED PLATFORM
          </p>
          <h2
            className="ai-platform__title"
            data-heading-reveal=""
            id="ai-platform-title"
          >
            One Platform.
            <br />
            <span>Smarter Marketing.</span>
            <br />
            Connected Business Growth.
          </h2>
          <p className="ai-platform__description">
            Discover how PANDAeCE combines AI-powered tools, digital marketing
            and our All-in-One CRM to manage leads, automate communication and
            simplify your entire customer journey.
          </p>
        </header>

        <div className="ai-platform__story">
          <div className="ai-platform__scene">
            <div className="ai-platform__scene-glow" aria-hidden="true" />
            <p className="ai-platform__scene-label">
              ALL-IN-ONE BUSINESS PLATFORM
            </p>
            <div className="ai-platform__orbit" ref={orbitRef}>
              <span className="ai-platform__orbit-trace" aria-hidden="true" />
              {platforms.map((platform, index) => (
                <button
                  aria-label={`${platform.name}: ${platform.detail}`}
                  aria-pressed={activePlatform === index}
                  className={`ai-platform-node ai-platform-node--${index}${
                    activePlatform === index ? " is-active" : ""
                  }`}
                  key={platform.name}
                  onClick={() => selectPlatform(index)}
                  type="button"
                >
                  <span className="ai-platform-node__counter">
                    <span className="ai-platform-node__icon" aria-hidden="true">
                      {platform.mark}
                    </span>
                    <span className="ai-platform-node__text">
                      <strong>{platform.name}</strong>
                      <small>{platform.detail}</small>
                    </span>
                  </span>
                </button>
              ))}
            </div>

            <article className="ai-platform-hub">
              <span className="ai-platform-hub__eyebrow">
                ALL-IN-ONE CRM
              </span>
              <div className="ai-platform-hub__brand">
                <span className="ai-platform-hub__mark" aria-hidden="true">
                  P
                </span>
                <span>PANDAeCE</span>
              </div>
              <h3>Your Entire Business. One Platform.</h3>
              <p>One connected home for your customers, team and growth.</p>
              <span className="ai-platform-hub__status">
                <span aria-hidden="true" />
                CUSTOMER JOURNEY CONNECTED
              </span>
            </article>
          </div>

          <div aria-hidden="true" className="ai-platform__markers" ref={markersRef}>
            {platforms.map((platform, index) => (
              <div
                className="ai-platform__marker"
                data-platform-step={index}
                key={platform.name}
              />
            ))}
          </div>
        </div>

        <div className="ai-platform-features">
          <p className="ai-platform-features__eyebrow">
            EVERYTHING YOUR TEAM NEEDS, CONNECTED
          </p>
          <ul>
            {features.map((feature, index) => (
              <li key={feature}>
                <span aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
