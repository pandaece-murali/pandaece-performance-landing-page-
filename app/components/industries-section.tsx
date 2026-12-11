"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

const industries = [
  {
    name: "Education & EdTech",
    description:
      "Attract prospective students with targeted campaigns, course enquiries and automated admission follow-ups.",
    metric: "COST PER LEAD · ENQUIRY RATE",
  },
  {
    name: "Real Estate",
    description:
      "Generate property enquiries, connect with serious buyers and drive site visit bookings.",
    metric: "COST PER LEAD · SITE VISITS",
  },
  {
    name: "E-commerce & Retail",
    description:
      "Turn product discovery into purchases through targeted ads, retargeting and conversion optimization.",
    metric: "ROAS · PURCHASE CONVERSION",
  },
  {
    name: "Healthcare",
    description:
      "Build digital visibility, attract relevant patient enquiries and simplify appointment journeys.",
    metric: "PATIENT ENQUIRIES · BOOKINGS",
  },
  {
    name: "B2B & Professional Services",
    description:
      "Reach decision-makers, generate qualified business leads and build a stronger sales pipeline.",
    metric: "QUALIFIED LEADS · CAC",
  },
  {
    name: "SaaS & Technology",
    description:
      "Drive product discovery, increase demo registrations and turn interested users into customers.",
    metric: "DEMO BOOKINGS · CUSTOMER CAC",
  },
  {
    name: "Travel & Hospitality",
    description:
      "Inspire travellers, increase booking enquiries and convert seasonal demand into reservations.",
    metric: "BOOKING RATE · ENQUIRIES",
  },
  {
    name: "Finance & Consulting",
    description:
      "Connect with the right audience through targeted campaigns and structured lead nurturing.",
    metric: "QUALIFIED LEADS · CONVERSION RATE",
  },
];

export default function IndustriesSection() {
  const scrollSpaceRef = useRef<HTMLDivElement>(null);
  const stickyRailRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragOrigin = useRef<{ startX: number; scrollLeft: number } | null>(null);
  const scrollDistance = useRef(0);
  const [scrollSpaceHeight, setScrollSpaceHeight] = useState<number | null>(
    null,
  );
  const [isDragging, setIsDragging] = useState(false);

  const scrollToTrackPosition = (position: number) => {
    const scrollSpace = scrollSpaceRef.current;
    const stickyRail = stickyRailRef.current;
    const distance = scrollDistance.current;
    if (!scrollSpace || !stickyRail || distance <= 0) return;

    const stickyTop = Number.parseFloat(window.getComputedStyle(stickyRail).top);
    const startY =
      scrollSpace.getBoundingClientRect().top +
      window.scrollY -
      (Number.isNaN(stickyTop) ? 0 : stickyTop);
    const progress = Math.max(0, Math.min(1, position / distance));

    window.scrollTo({
      top: startY + progress * distance,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  useEffect(() => {
    const scrollSpace = scrollSpaceRef.current;
    const stickyRail = stickyRailRef.current;
    const track = trackRef.current;
    if (!scrollSpace || !stickyRail || !track) return;

    let frame = 0;
    const syncHorizontalScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const distance = scrollDistance.current;
        if (distance <= 0) return;

        const stickyTop = Number.parseFloat(
          window.getComputedStyle(stickyRail).top,
        );
        const startY =
          scrollSpace.getBoundingClientRect().top +
          window.scrollY -
          (Number.isNaN(stickyTop) ? 0 : stickyTop);
        const progress = Math.max(
          0,
          Math.min(1, (window.scrollY - startY) / distance),
        );
        track.scrollLeft = progress * distance;
      });
    };

    const measureScrollRange = () => {
      scrollDistance.current = Math.max(
        0,
        track.scrollWidth - track.clientWidth,
      );
      const height = stickyRail.offsetHeight + scrollDistance.current;
      setScrollSpaceHeight((currentHeight) =>
        currentHeight === height ? currentHeight : height,
      );
      syncHorizontalScroll();
    };

    const resizeObserver = new ResizeObserver(measureScrollRange);
    resizeObserver.observe(stickyRail);
    resizeObserver.observe(track);
    window.addEventListener("scroll", syncHorizontalScroll, { passive: true });
    window.addEventListener("resize", measureScrollRange);
    measureScrollRange();

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("scroll", syncHorizontalScroll);
      window.removeEventListener("resize", measureScrollRange);
      cancelAnimationFrame(frame);
    };
  }, []);

  const scrollByPage = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;

    scrollToTrackPosition(track.scrollLeft + direction * track.clientWidth);
  };

  const startDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    dragOrigin.current = {
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsDragging(true);
  };

  const moveDrag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragOrigin.current) return;
    event.currentTarget.scrollLeft =
      dragOrigin.current.scrollLeft - (event.clientX - dragOrigin.current.startX);
  };

  const endDrag = (syncPagePosition = false) => {
    if (syncPagePosition && trackRef.current) {
      scrollToTrackPosition(trackRef.current.scrollLeft);
    }
    dragOrigin.current = null;
    setIsDragging(false);
  };

  return (
    <section
      className="industries"
      data-section-reveal=""
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="industries__grid" aria-hidden="true" />
      <div className="industries__content">
        <div className="industries__heading-row">
          <div className="industries__intro">
            <p className="industries__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              INDUSTRIES WE SERVE
            </p>
            <h2
              className="industries__title"
              data-heading-reveal=""
              id="industries-title"
            >
              Growth strategies for
              <br />
              <span>every kind of business.</span>
            </h2>
            <p className="industries__description">
              Every industry has a different audience, buying journey and
              growth challenge. We build performance marketing strategies
              around what moves your business forward.
            </p>
          </div>

          <div className="industries__actions">
            <button
              className="industries__explore"
              onClick={() =>
                scrollToTrackPosition(
                  trackRef.current?.scrollWidth ?? 0,
                )
              }
              type="button"
            >
              Explore All Industries <span aria-hidden="true">→</span>
            </button>
            <div className="industries__arrows" aria-label="Carousel controls">
              <button
                aria-label="Show previous industries"
                className="industries__arrow"
                onClick={() => scrollByPage(-1)}
                type="button"
              >
                <span aria-hidden="true">←</span>
              </button>
              <button
                aria-label="Show next industries"
                className="industries__arrow"
                onClick={() => scrollByPage(1)}
                type="button"
              >
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </div>

        <div
          className="industries__scroll-space"
          ref={scrollSpaceRef}
          style={{
            height:
              scrollSpaceHeight === null
                ? undefined
                : `${scrollSpaceHeight}px`,
          }}
        >
          <div className="industries__sticky-rail" ref={stickyRailRef}>
            <div
              aria-label="Industries we serve"
              aria-roledescription="carousel"
              className={`industries__track${isDragging ? " is-dragging" : ""}`}
              id="industry-cards"
              onPointerCancel={() => endDrag()}
              onPointerDown={startDrag}
              onPointerMove={moveDrag}
              onPointerUp={() => endDrag(true)}
              ref={trackRef}
              role="region"
              tabIndex={0}
            >
              {industries.map((industry, index) => (
                <article
                  aria-label={`${index + 1} of ${industries.length}`}
                  aria-roledescription="slide"
                  className="industry-card"
                  key={industry.name}
                >
                  <span className="industry-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="industry-card__title">{industry.name}</h3>
                  <p className="industry-card__description">
                    {industry.description}
                  </p>
                  <p className="industry-card__metric">{industry.metric}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
