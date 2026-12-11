"use client";

import { useState } from "react";

const navigation = [
  { label: "How We Work", href: "#funnel-title" },
  { label: "Industries", href: "#industries" },
  { label: "Technology", href: "#marketing-tech-title" },
  { label: "FAQs", href: "#faq-title" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          aria-label="PandaeCE home"
          className="site-brand"
          href="#top"
          onClick={closeMenu}
        >
          <span className="site-brand__mark" aria-hidden="true">
            P
          </span>
          <span className="site-brand__word">
            PANDA<span>eCE</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="site-header__cta" href="#contact" onClick={closeMenu}>
          Let&apos;s Talk <span aria-hidden="true">↗</span>
        </a>

        <div className="site-menu">
          <button
            aria-controls="site-mobile-navigation"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="site-menu__toggle"
            onClick={() => setMenuOpen((open) => !open)}
            type="button"
          >
            <span className="site-menu__icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          {menuOpen && (
            <nav
              aria-label="Mobile navigation"
              className="site-menu__panel"
              id="site-mobile-navigation"
            >
              {navigation.map((item) => (
                <a href={item.href} key={item.href} onClick={closeMenu}>
                  {item.label}
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer" data-section-reveal="" id="contact">
      <div className="site-footer__inner">
        <div className="site-footer__main">
          <div className="site-footer__brand-block">
            <a className="site-brand" href="#top" aria-label="PandaeCE home">
              <span className="site-brand__mark" aria-hidden="true">
                P
              </span>
              <span className="site-brand__word">
                PANDA<span>eCE</span>
              </span>
            </a>
            <p>
              Performance marketing and smart automation to turn opportunities
              into measurable growth.
            </p>
          </div>

          <nav className="site-footer__links" aria-label="Footer navigation">
            <h2>Explore</h2>
            {navigation.map((item) => (
              <a href={item.href} key={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="site-footer__contact">
            <h2>Ready to grow?</h2>
            <p>Let&apos;s talk about what your business needs next.</p>
            <a
              className="site-footer__contact-link"
              href="https://wa.me/919619401662"
              rel="noreferrer"
              target="_blank"
            >
              Start a WhatsApp conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>PANDAeCE. All rights reserved.</p>
          <a href="#top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  );
}