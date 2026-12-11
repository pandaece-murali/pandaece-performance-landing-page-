"use client";

import { useEffect, useState } from "react";

const stages = [
  {
    id: "tofu",
    acronym: "TOFU",
    label: "AWARENESS",
    diagramLabel: "Get discovered",
    title: "Get noticed by the right audience.",
    description:
      "Introduce your brand to potential customers through targeted campaigns, engaging creatives and search visibility. Build awareness and attract people who are most likely to need your products or services.",
    channels: [
      "Meta Ads (Facebook & Instagram)",
      "Google Display Ads",
      "YouTube Ads",
      "Social Media Marketing",
      "SEO & Content Marketing",
    ],
    measures:
      "Reach · Impressions · Engagement Rate · Cost Per Click · Website Visits",
  },
  {
    id: "mofu",
    acronym: "MOFU",
    label: "CONSIDERATION",
    diagramLabel: "Build interest",
    title: "Turn curious visitors into interested leads.",
    description:
      "Keep your brand in consideration with strategic retargeting, valuable content and conversion-focused landing pages. Build trust and encourage potential customers to take the next step.",
    channels: [
      "Google Search Ads",
      "Remarketing & Retargeting",
      "Landing Page Optimization",
      "Lead Generation Campaigns",
      "LinkedIn Ads",
    ],
    measures:
      "Landing Page Conversion Rate · Cost Per Lead · Qualified Leads · Engagement",
  },
  {
    id: "bofu",
    acronym: "BOFU",
    label: "CONVERSION",
    diagramLabel: "Generate customers",
    title: "Turn qualified leads into paying customers.",
    description:
      "Convert high-intent prospects with persuasive offers, optimized campaigns and faster follow-ups. Connect your ads, landing pages and CRM to help your sales team close more opportunities.",
    channels: [
      "Google Search & Meta Conversion Ads",
      "Conversion Rate Optimization",
      "WhatsApp Automation",
      "CRM Integration",
      "Sales Funnel Optimization",
    ],
    measures:
      "Cost Per Acquisition · Conversion Rate · Lead-to-Customer Rate · ROAS",
  },
  {
    id: "ltv",
    acronym: "LTV",
    label: "RETENTION",
    diagramLabel: "Grow relationships",
    title: "Turn customers into long-term growth.",
    description:
      "Keep customers engaged through personalized communication, automated follow-ups and strategic remarketing. Build lasting relationships that encourage repeat purchases and referrals.",
    channels: [
      "CRM & Marketing Automation",
      "WhatsApp Business API",
      "Email & SMS Marketing",
      "Customer Retargeting",
      "Customer Engagement Workflows",
    ],
    measures:
      "Repeat Purchase Rate · Customer Lifetime Value · Retention Rate · Customer Engagement",
  },
];

export default function FunnelSection() {
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    const cards = document.querySelectorAll<HTMLElement>("[data-funnel-stage]");
    let frame = 0;

    const updateActiveStage = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const focusY =
          window.innerHeight *
          (window.matchMedia("(max-width: 700px)").matches ? 0.65 : 0.52);
        let nextStage = 0;
        let closestDistance = Number.POSITIVE_INFINITY;

        cards.forEach((card, index) => {
          const bounds = card.getBoundingClientRect();
          const distance =
            focusY < bounds.top
              ? bounds.top - focusY
              : focusY > bounds.bottom
                ? focusY - bounds.bottom
                : Math.abs((bounds.top + bounds.bottom) / 2 - focusY);

          if (distance < closestDistance) {
            closestDistance = distance;
            nextStage = index;
          }
        });

        setActiveStage((currentStage) =>
          currentStage === nextStage ? currentStage : nextStage,
        );
      });
    };

    window.addEventListener("scroll", updateActiveStage, { passive: true });
    window.addEventListener("resize", updateActiveStage);
    updateActiveStage();

    return () => {
      window.removeEventListener("scroll", updateActiveStage);
      window.removeEventListener("resize", updateActiveStage);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollToStage = (index: number) => {
    setActiveStage(index);
    document
      .getElementById(`funnel-card-${stages[index].id}`)
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: window.matchMedia("(max-width: 700px)").matches
          ? "start"
          : "center",
      });
  };

  return (
    <section
      className="funnel"
      data-section-reveal=""
      aria-labelledby="funnel-title"
    >
      <div className="funnel__grid" aria-hidden="true" />
      <header className="funnel__intro">
        <p className="funnel__eyebrow">
          <span className="hero__eyebrow-dot" aria-hidden="true" />
          THE COMPLETE CUSTOMER JOURNEY
        </p>
        <h2
          className="funnel__title"
          data-heading-reveal=""
          id="funnel-title"
        >
          Don&apos;t just generate traffic.
          <br />
          Build a system that
          <br />
          <span>turns interest into revenue.</span>
        </h2>
        <p className="funnel__description">
          From the first interaction to the final purchase and beyond, PANDAeCE
          connects advertising, conversion experiences, CRM and automation to
          create a smarter customer journey.
        </p>
      </header>

      <div className="funnel__layout">
        <aside className="funnel-visual" aria-label="Full funnel stage navigation">
          <div className="funnel-visual__sticky">
            <p className="funnel-visual__caption">THE GROWTH JOURNEY</p>
            <div className="funnel-visual__diagram">
              {stages.map((stage, index) => (
                <button
                  aria-pressed={activeStage === index}
                  className={`funnel-visual__step funnel-visual__step--${index}${
                    activeStage === index ? " is-active" : ""
                  }`}
                  key={stage.id}
                  onClick={() => scrollToStage(index)}
                  type="button"
                >
                  <span className="funnel-visual__step-inner">
                    <span className="funnel-visual__step-title">
                      <span className="funnel-visual__number">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true"> · </span>
                      {stage.label}
                    </span>
                    <span className="funnel-visual__step-description">
                      {stage.diagramLabel}
                    </span>
                  </span>
                </button>
              ))}
            </div>
            <p className="funnel-visual__footnote">
              ONE JOURNEY. FOUR CONNECTED STAGES.
            </p>
          </div>
        </aside>

        <div className="funnel__cards">
          {stages.map((stage, index) => (
            <article
              aria-labelledby={`funnel-card-title-${stage.id}`}
              className={`funnel-card${
                activeStage === index ? " funnel-card--active" : ""
              }`}
              data-funnel-stage={index}
              id={`funnel-card-${stage.id}`}
              key={stage.id}
            >
              <div className="funnel-card__topline">
                <span className="funnel-card__badge">{stage.acronym}</span>
                <span className="funnel-card__stage">{stage.label}</span>
                <span className="funnel-card__counter">
                  0{index + 1} / 04
                </span>
              </div>
              <h3
                className="funnel-card__title"
                id={`funnel-card-title-${stage.id}`}
              >
                {stage.title}
              </h3>
              <p className="funnel-card__description">{stage.description}</p>

              <div className="funnel-card__details">
                <div className="funnel-card__channels">
                  <h4>CHANNELS WE USE</h4>
                  <ul>
                    {stage.channels.map((channel) => (
                      <li key={channel}>{channel}</li>
                    ))}
                  </ul>
                </div>
                <div className="funnel-card__measures">
                  <h4>WHAT WE MEASURE</h4>
                  <p>{stage.measures}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
