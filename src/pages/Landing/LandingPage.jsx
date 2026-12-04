import React, { useEffect, useRef, useState } from 'react';
import { ArrowRightOutlined } from '@ant-design/icons';
import '../../styles/landing.scss';

const SECTORS = [
  {
    code: '01',
    name: 'Cafe & Restaurant',
    tagline: 'Table billing, live Kitchen KOT & split Cash/UPI.',
    modules: ['Dine-In / Table #', 'Kitchen KOT & Recall', '58mm / 80mm Receipt', 'Veg / Non-Veg Filter'],
    metric: 'KOT + Counter',
  },
  {
    code: '02',
    name: 'Bakery & Sweets',
    tagline: 'Fast rush-hour counter checkout with held bill queues.',
    modules: ['Visual Item Grid', 'Hold & Recall Bills', 'Daily Top Sellers', 'Quick Discount'],
    metric: 'Rush-Hour Ready',
  },
  {
    code: '03',
    name: 'Maligai & Grocery',
    tagline: 'High-speed item lookup, stock tracking & GST summary.',
    modules: ['Item Code Search', 'Stock Qty & Alerts', 'Cash / UPI / Card Split', 'Day-by-Day Sales'],
    metric: 'Stock + GST',
  },
  {
    code: '04',
    name: 'Electrical & Hardware',
    tagline: 'Large SKU catalog, cost margin view & HSN invoicing.',
    modules: ['Cost & Margin %', 'HSN Code & Tax', 'Bulk CSV Export', 'JSON Backup & Restore'],
    metric: 'Margin + HSN',
  },
  {
    code: '05',
    name: 'Departmental Store',
    tagline: 'Multi-outlet workspace with role-safe staff & PIN login.',
    modules: ['Multi-Company Switch', 'Owner & Cashier Roles', '4-Digit Quick PIN', 'SQLite Local Engine'],
    metric: 'Multi-Counter',
  },
];

const SPECS = [
  {
    no: '01',
    title: 'Multi-Company Switcher',
    tag: 'WORKSPACE',
    detail: 'Sign in once with your username & password, see every shop you run, and click straight into billing.',
  },
  {
    no: '02',
    title: 'Sub-2-Second Counter Billing',
    tag: 'SPEED',
    detail: 'Keyboard search (F2), instant quantity steppers, item notes, discounts, and cash change calculator.',
  },
  {
    no: '03',
    title: 'Kitchen KOT & Unpaid Recall',
    tag: 'KITCHEN',
    detail: 'Send orders to the kitchen display, track live status, and recall any unpaid KOT back to the bill.',
  },
  {
    no: '04',
    title: 'Offline-First SQLite Storage',
    tag: 'RELIABILITY',
    detail: 'Zero internet dependency at the counter with local SQLite persistence and 1-click JSON backup.',
  },
  {
    no: '05',
    title: 'Plain-English Owner Reports',
    tag: 'CLARITY',
    detail: 'Cash in drawer, UPI + Card totals, top-selling items, and GST summaries without accounting jargon.',
  },
  {
    no: '06',
    title: 'Role-Safe Staff Access',
    tag: 'SECURITY',
    detail: 'Separate Owner, Cashier, and Kitchen permissions with full password or quick 4-digit staff PIN.',
  },
];

/** Unique Swiss-grid monochrome Landing Page (Light Grey, Grey, Light Black, Black). */
export const LandingPage = ({ onSignIn }) => {
  const rootRef = useRef(null);
  const [activeSectorIdx, setActiveSectorIdx] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const targets = root.querySelectorAll('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const currentSector = SECTORS[activeSectorIdx];

  return (
    <div ref={rootRef} className="swiss-page">
      {/* Minimal Architectural Top Bar */}
      <header className="swiss-topbar">
        <div className="swiss-topbar__inner">
          <div className="swiss-brand">
            <img src="./logo.png" alt="TemptPOS" className="swiss-brand__logo" />
            <span className="swiss-brand__name">TEMPTPOS</span>
            <span className="swiss-brand__ver">SYS // V2</span>
          </div>

          <div className="swiss-topbar__right">
            <span className="swiss-status">
              <span className="swiss-status__dot" aria-hidden="true" />
              SQLITE READY
            </span>
            <button type="button" className="swiss-btn-dark" onClick={onSignIn}>
              Sign In <ArrowRightOutlined />
            </button>
          </div>
        </div>
      </header>

      <main className="swiss-main">
        {/* Hero Band — Hairline Grid */}
        <section className="swiss-hero">
          <div className="swiss-hero__meta hero-anim hero-anim--1">
            <span>00 / MULTI-SHOP BILLING ARCHITECTURE</span>
            <span>CAFE · BAKERY · GROCERY · ELECTRICAL · RETAIL</span>
          </div>

          <h1 className="swiss-hero__title hero-anim hero-anim--2">
            Built for every counter.<br />
            <span>Zero clutter. Pure speed.</span>
          </h1>

          <div className="swiss-hero__bottom hero-anim hero-anim--3">
            <p className="swiss-hero__desc">
              Sign in with your account to view all your companies in one workspace,
              click any outlet, and start billing immediately.
            </p>
            <div className="swiss-hero__actions">
              <button type="button" className="swiss-btn-dark swiss-btn-dark--lg" onClick={onSignIn}>
                Enter Workspace <ArrowRightOutlined />
              </button>
              <a href="#sectors" className="swiss-btn-outline">
                Explore Modules
              </a>
            </div>
          </div>
        </section>

        {/* Interactive Sector Specification Matrix */}
        <section id="sectors" data-reveal className="swiss-matrix reveal-up">
          <div className="swiss-matrix__head">
            <span>01 / SELECT BUSINESS TYPE</span>
            <span>{currentSector.metric.toUpperCase()}</span>
          </div>

          <div className="swiss-matrix__tabs" role="tablist" aria-label="Business sectors">
            {SECTORS.map((sec, idx) => {
              const active = idx === activeSectorIdx;
              return (
                <button
                  key={sec.code}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveSectorIdx(idx)}
                  className={`swiss-tab ${active ? 'swiss-tab--active' : ''}`}
                >
                  <span className="swiss-tab__code">{sec.code}</span>
                  <span className="swiss-tab__name">{sec.name}</span>
                </button>
              );
            })}
          </div>

          <div key={currentSector.code} className="swiss-matrix__body">
            <div className="swiss-matrix__info">
              <div className="swiss-matrix__code">{currentSector.code}</div>
              <h2 className="swiss-matrix__title">{currentSector.name}</h2>
              <p className="swiss-matrix__tagline">{currentSector.tagline}</p>
            </div>

            <div className="swiss-matrix__specs">
              {currentSector.modules.map((mod, i) => (
                <div key={mod} className="swiss-spec-cell">
                  <span>0{i + 1}</span>
                  <strong>{mod}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbered Capability Ledger */}
        <section data-reveal className="swiss-ledger reveal-up">
          <div className="swiss-ledger__head">
            <span>02 / SYSTEM CAPABILITIES</span>
            <span>06 CORE MODULES</span>
          </div>

          <div className="swiss-ledger__rows">
            {SPECS.map((item) => (
              <article key={item.no} className="swiss-row">
                <div className="swiss-row__no">{item.no}</div>
                <div className="swiss-row__title">{item.title}</div>
                <div className="swiss-row__detail">{item.detail}</div>
                <div className="swiss-row__tag">{item.tag}</div>
              </article>
            ))}
          </div>
        </section>

        {/* Execution Flow Strip */}
        <section data-reveal className="swiss-flow reveal-up">
          <div className="swiss-flow__step">
            <span>STEP 01</span>
            <strong>Sign In</strong>
            <p>Username, password, or 4-digit staff PIN.</p>
          </div>
          <div className="swiss-flow__arrow" aria-hidden="true">→</div>
          <div className="swiss-flow__step">
            <span>STEP 02</span>
            <strong>Pick Company</strong>
            <p>View all your outlets or add a new shop.</p>
          </div>
          <div className="swiss-flow__arrow" aria-hidden="true">→</div>
          <div className="swiss-flow__step">
            <span>STEP 03</span>
            <strong>Bill Fast</strong>
            <p>Instant POS counter, KOT &amp; thermal print.</p>
          </div>
          <button type="button" className="swiss-flow__cta" onClick={onSignIn}>
            Sign In Now <ArrowRightOutlined />
          </button>
        </section>
      </main>

      <footer className="swiss-footer">
        <span>TEMPTPOS · MONOCHROME BILLING SYSTEM</span>
        <span>LOCAL SQLITE · SAFE &amp; FAST</span>
      </footer>
    </div>
  );
};
