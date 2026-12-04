import React, { useEffect, useRef } from 'react';
import { RightOutlined } from '@ant-design/icons';
import '../../styles/landing.scss';

const PROMO_TILES = [
  {
    tone: 'light',
    eyebrow: 'Multi-Company',
    title: 'All your shops.',
    sub: 'Sign in once. Pick any outlet and jump straight to its counter.',
  },
  {
    tone: 'dark',
    eyebrow: 'Kitchen KOT',
    title: 'Tap. Cook. Recall.',
    sub: 'Send tickets to the kitchen and recall them into the bill in one tap.',
  },
  {
    tone: 'dark',
    eyebrow: 'Offline Engine',
    title: 'SQLite speed.',
    sub: 'Works at full speed even when the internet drops, with instant backup.',
  },
  {
    tone: 'light',
    eyebrow: 'Owner Reports',
    title: 'Crystal clear.',
    sub: 'Cash in drawer, UPI, card, and top-selling items in plain words.',
  },
];

const SECTORS = [
  { name: 'Cafe & Restaurant', detail: 'Dine-in tables, live KOT & split payments.' },
  { name: 'Bakery & Sweets', detail: 'Fast rush-hour billing & held bill queues.' },
  { name: 'Maligai & Grocery', detail: 'Stock tracking, item codes & GST summary.' },
  { name: 'Electrical & Hardware', detail: 'Cost margins, HSN codes & bulk catalog.' },
  { name: 'Departmental Store', detail: 'Multi-counter access with staff PINs.' },
];

/** Apple.com-inspired alternating Light & Dark Monochrome Landing Page. */
export const LandingPage = ({ onSignIn }) => {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('[data-apple-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-in'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="ap-page">
      {/* Frosted 44px Apple-style Nav */}
      <header className="ap-nav-wrap">
        <div className="ap-nav">
          <a href="#top" className="ap-nav__brand">
            <img src="./logo.png" alt="TemptPOS" className="ap-nav__logo" />
            <span>TemptPOS</span>
          </a>

          <nav className="ap-nav__links" aria-label="Primary">
            <a href="#shops">Shops</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#flow">How it works</a>
          </nav>

          <button type="button" className="ap-nav__signin" onClick={onSignIn}>
            Sign In
          </button>
        </div>
      </header>

      {/* Band 1: Full-Bleed Light Hero */}
      <section id="top" className="ap-band ap-band--light ap-hero">
        <div className="ap-hero__inner">
          <p className="ap-hero__kicker ap-enter ap-enter--1">TemptPOS</p>
          <h1 className="ap-hero__title ap-enter ap-enter--2">
            Every counter.<br />
            One effortless flow.
          </h1>
          <p className="ap-hero__sub ap-enter ap-enter--3">
            Fast, reliable billing for cafes, bakeries, grocery, electrical, and departmental stores.
          </p>
          <div className="ap-hero__actions ap-enter ap-enter--4">
            <button type="button" className="ap-pill-btn ap-pill-btn--dark" onClick={onSignIn}>
              Sign In to Your Shops
            </button>
            <a href="#capabilities" className="ap-link-cta">
              Learn more <RightOutlined />
            </a>
          </div>
        </div>
      </section>

      {/* Band 2: Full-Bleed Pure Black Showcase */}
      <section id="shops" className="ap-band ap-band--black ap-showcase">
        <div data-apple-reveal className="ap-showcase__head ap-reveal">
          <h2 className="ap-display ap-display--light">Built for every shop you run.</h2>
          <p className="ap-lead ap-lead--muted">
            One login opens all your businesses. Click a shop, and you are already at the counter.
          </p>
        </div>

        <div data-apple-reveal className="ap-sector-strip ap-reveal">
          {SECTORS.map((s) => (
            <div key={s.name} className="ap-sector-item">
              <h3>{s.name}</h3>
              <p>{s.detail}</p>
            </div>
          ))}
        </div>

        <div data-apple-reveal className="ap-showcase__cta ap-reveal">
          <button type="button" className="ap-pill-btn ap-pill-btn--white" onClick={onSignIn}>
            Open Your Workspace
          </button>
        </div>
      </section>

      {/* Band 3: Apple 2-Up Promo Grid */}
      <section id="capabilities" className="ap-grid-section">
        <div className="ap-promo-grid">
          {PROMO_TILES.map((tile, idx) => (
            <article
              key={tile.eyebrow}
              data-apple-reveal
              className={`ap-tile ap-tile--${tile.tone} ap-reveal`}
              style={{ transitionDelay: `${(idx % 2) * 90}ms` }}
            >
              <span className="ap-tile__eyebrow">{tile.eyebrow}</span>
              <h3 className="ap-tile__title">{tile.title}</h3>
              <p className="ap-tile__sub">{tile.sub}</p>
              <button type="button" className="ap-tile__link" onClick={onSignIn}>
                Get started <RightOutlined />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Band 4: Clean 3-Step Flow (Light Grey) */}
      <section id="flow" className="ap-band ap-band--grey ap-flow-band">
        <div data-apple-reveal className="ap-flow-band__head ap-reveal">
          <h2 className="ap-display ap-display--dark">Safe. Fast. Ready in three steps.</h2>
        </div>

        <div className="ap-steps-row">
          <div data-apple-reveal className="ap-step ap-reveal">
            <span className="ap-step__num">1</span>
            <h3>Sign In</h3>
            <p>Use your username and password or your 4-digit staff PIN.</p>
          </div>
          <div data-apple-reveal className="ap-step ap-reveal" style={{ transitionDelay: '90ms' }}>
            <span className="ap-step__num">2</span>
            <h3>Select Your Company</h3>
            <p>View every shop you own or manage in one clean screen.</p>
          </div>
          <div data-apple-reveal className="ap-step ap-reveal" style={{ transitionDelay: '180ms' }}>
            <span className="ap-step__num">3</span>
            <h3>Start Billing</h3>
            <p>Jump straight into the POS counter — fast, local, and accurate.</p>
          </div>
        </div>

        <div data-apple-reveal className="ap-flow-band__cta ap-reveal">
          <button type="button" className="ap-pill-btn ap-pill-btn--dark" onClick={onSignIn}>
            Sign In Now
          </button>
        </div>
      </section>

      {/* Apple-style Minimal Footer */}
      <footer className="ap-footer">
        <div className="ap-footer__inner">
          <span>TemptPOS — Multi-Shop Billing System</span>
          <span>Local SQLite · Role-Safe Access · Fast Counter</span>
        </div>
      </footer>
    </div>
  );
};
