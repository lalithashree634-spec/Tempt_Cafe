import React, { useEffect, useRef, useState } from 'react';
import { RightOutlined } from '@ant-design/icons';
import '../../styles/landing.scss';

const PROMO_TILES = [
  {
    tone: 'light',
    eyebrow: 'Mobile · Desktop · Android · iOS',
    title: 'Bill on any device.',
    sub: 'Runs smoothly on Android phones, iPhones, iPads, tablets, and Windows/Mac desktops.',
  },
  {
    tone: 'dark',
    eyebrow: 'Offline & Online',
    title: 'Never stops billing.',
    sub: 'Keep billing offline with local SQLite speed and sync cleanly whenever online.',
  },
  {
    tone: 'dark',
    eyebrow: 'Multi-Company',
    title: 'All your shops.',
    sub: 'Sign in once. Pick any outlet and jump straight to its counter.',
  },
  {
    tone: 'light',
    eyebrow: 'Kitchen KOT & Reports',
    title: 'Crystal clear.',
    sub: 'Send KOTs to kitchen, recall unpaid tickets, and view plain-English sales.',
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
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - window.innerHeight;
      const pct = total > 0 ? Math.min(1, Math.max(0, window.scrollY / total)) : 0;
      setScrollProgress(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="ap-page">
      {/* Frosted 48px Apple-style Nav + Scroll Progress Hairline */}
      <header className="ap-nav-wrap">
        <div className="ap-nav">
          <a href="#top" className="ap-nav__brand">
            <img src="./logo.png" alt="TemptPOS" className="ap-nav__logo" />
            <span>TemptPOS</span>
          </a>

          <nav className="ap-nav__links" aria-label="Primary">
            <a href="#shops">Shops</a>
            <a href="#capabilities">Devices &amp; Sync</a>
            <a href="#flow">How it works</a>
          </nav>

          <button type="button" className="ap-nav__signin" onClick={onSignIn}>
            Sign In
          </button>
        </div>
        <div
          className="ap-scroll-bar"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      {/* Band 1: Full-Bleed Light Hero with Studio Background Image */}
      <section id="top" className="ap-band ap-band--light ap-hero">
        <div className="ap-hero__bg" aria-hidden="true">
          <span className="ap-orb ap-orb--one" />
          <span className="ap-orb ap-orb--two" />
        </div>

        <div className="ap-hero__inner">
          <p className="ap-hero__kicker ap-enter ap-enter--1">
            Mobile · Desktop · Android · iOS · Offline &amp; Online
          </p>
          <h1 className="ap-hero__title ap-enter ap-enter--2">
            Every counter.<br />
            <span>One effortless flow.</span>
          </h1>
          <p className="ap-hero__sub ap-enter ap-enter--3">
            POS billing built for Mobile, Desktop, Android, and iOS — works seamlessly both
            Offline and Online for cafes, bakeries, grocery, electrical, and departmental stores.
          </p>
          <div className="ap-hero__actions ap-enter ap-enter--4">
            <button type="button" className="ap-pill-btn ap-pill-btn--dark ap-pill-btn--shine" onClick={onSignIn}>
              Sign In to Your Shops
            </button>
            <a href="#capabilities" className="ap-link-cta">
              Learn more <RightOutlined />
            </a>
          </div>
        </div>
      </section>

      {/* Band 2: Full-Bleed Dark Showcase with Studio Background Image */}
      <section id="shops" className="ap-band ap-band--black ap-showcase">
        <div className="ap-showcase__aura" aria-hidden="true" />
        <div data-apple-reveal className="ap-showcase__head ap-reveal">
          <h2 className="ap-display ap-display--light">Built for every shop you run.</h2>
          <p className="ap-lead ap-lead--muted">
            One login opens all your businesses on Android, iOS, or Desktop — online or offline.
          </p>
        </div>

        <div className="ap-sector-strip">
          {SECTORS.map((s, idx) => (
            <div
              key={s.name}
              data-apple-reveal
              className="ap-sector-item ap-reveal"
              style={{ transitionDelay: `${idx * 70}ms` }}
            >
              <h3>{s.name}</h3>
              <p>{s.detail}</p>
            </div>
          ))}
        </div>

        <div data-apple-reveal className="ap-showcase__cta ap-reveal">
          <button type="button" className="ap-pill-btn ap-pill-btn--white ap-pill-btn--shine" onClick={onSignIn}>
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
              style={{ transitionDelay: `${(idx % 2) * 100}ms` }}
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
            <p>Use your username and password or your 4-digit staff PIN on any device.</p>
          </div>
          <div data-apple-reveal className="ap-step ap-reveal" style={{ transitionDelay: '90ms' }}>
            <span className="ap-step__num">2</span>
            <h3>Select Your Company</h3>
            <p>View every shop you own or manage in one clean screen.</p>
          </div>
          <div data-apple-reveal className="ap-step ap-reveal" style={{ transitionDelay: '180ms' }}>
            <span className="ap-step__num">3</span>
            <h3>Start Billing</h3>
            <p>Jump straight into the POS counter — offline or online, mobile or desktop.</p>
          </div>
        </div>
      </section>

      {/* Band 5: Full-Bleed Dark Monochrome CTA Section */}
      <section className="ap-cta-band">
        <div className="ap-cta-band__glow" aria-hidden="true" />
        <div data-apple-reveal className="ap-cta-band__inner ap-reveal">
          <p className="ap-cta-band__kicker">Android · iOS · Desktop · Offline &amp; Online</p>
          <h2 className="ap-cta-band__title">Ready for every counter.</h2>
          <p className="ap-cta-band__sub">
            Sign in with your account to view all your companies, switch outlets effortlessly,
            and start billing in seconds.
          </p>
          <div className="ap-cta-band__actions">
            <button type="button" className="ap-pill-btn ap-pill-btn--white ap-pill-btn--shine" onClick={onSignIn}>
              Sign In to Your Shops
            </button>
            <a href="#top" className="ap-link-cta ap-link-cta--light">
              Back to top <RightOutlined />
            </a>
          </div>
        </div>
      </section>

      {/* Antigravity-style Structured Footer + Giant Wordmark */}
      <footer className="ap-footer">
        <div className="ap-footer__top">
          <div className="ap-footer__brand-col">
            <div className="ap-footer__brand">
              <img src="./logo.png" alt="TemptPOS" className="ap-footer__logo" />
              <span>TemptPOS</span>
            </div>
            <p className="ap-footer__tagline">
              Multi-shop POS billing built for Mobile, Desktop, Android, and iOS — online and offline.
            </p>
          </div>

          <div className="ap-footer__cols">
            <div className="ap-footer__col">
              <h4>Platform</h4>
              <a href="#top">Overview</a>
              <a href="#shops">Supported Shops</a>
              <a href="#capabilities">Devices &amp; Sync</a>
              <a href="#flow">How It Works</a>
            </div>
            <div className="ap-footer__col">
              <h4>Industries</h4>
              <span>Cafe &amp; Restaurant</span>
              <span>Bakery &amp; Sweets</span>
              <span>Maligai &amp; Grocery</span>
              <span>Electrical &amp; Retail</span>
            </div>
            <div className="ap-footer__col">
              <h4>Access</h4>
              <button type="button" onClick={onSignIn}>Sign In</button>
              <span>Android &amp; iOS</span>
              <span>Windows &amp; Mac</span>
              <span>Offline SQLite</span>
            </div>
          </div>
        </div>

        <div className="ap-footer__bar">
          <span>© {new Date().getFullYear()} TemptPOS. All rights reserved.</span>
          <span>Safe · Fast · Multi-Shop Billing</span>
        </div>

        <div className="ap-footer__wordmark-wrap" aria-hidden="true">
          <div className="ap-footer__wordmark">TemptPOS</div>
        </div>
      </footer>
    </div>
  );
};
