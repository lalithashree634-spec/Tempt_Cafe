import React, { useEffect, useRef } from 'react';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BarChartOutlined,
  CheckOutlined,
  DatabaseOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  SnippetsOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import '../../styles/landing.scss';

const SECTORS = [
  'Cafe & Restaurant',
  'Bakery & Sweets',
  'Maligai / Grocery',
  'Electrical & Hardware',
  'Departmental Store',
];

const HERO_METRICS = [
  { value: '5+ Sectors', label: 'Cafe, Bakery, Grocery, Electrical & Retail' },
  { value: '< 2 sec', label: 'Fast Counter Bill & Thermal Print' },
  { value: '100% Local', label: 'Offline-Ready SQLite Database' },
  { value: 'Role Safe', label: 'Owner, Cashier & Kitchen Access' },
];

const INDUSTRIES = [
  {
    tag: 'Food & Beverage',
    title: 'Cafe & Restaurant',
    desc: 'Dine-in table tracking, instant Kitchen KOT tickets, recall-to-bill workflow, and split Cash/UPI payments.',
    points: ['Table # & Dine-in / Takeaway', 'Live KOT display & recall', '58mm & 80mm thermal bills'],
  },
  {
    tag: 'Fresh Counter',
    title: 'Bakery & Sweets',
    desc: 'Quick item grid with images, veg/eggless tags, held orders for rush hours, and fast counter checkout.',
    points: ['Visual category & dish cards', 'Hold & recall customer queues', 'Daily top-selling item stats'],
  },
  {
    tag: 'Daily Essentials',
    title: 'Maligai & Departmental',
    desc: 'High-speed counter billing, stock quantity tracking, low-stock alerts, and clear GST tax summaries.',
    points: ['SKU / item code search', 'Real-time stock count & alerts', 'Cash, UPI & Card split'],
  },
  {
    tag: 'Trade & Hardware',
    title: 'Electrical & Hardware',
    desc: 'Manage large product catalogs, cost vs selling margin, HSN codes, and GST-ready customer invoices.',
    points: ['Cost & margin visibility', 'HSN code & GST breakdown', 'One-click CSV & JSON backup'],
  },
];

const FEATURES = [
  {
    icon: <ThunderboltOutlined />,
    title: 'Zero-Lag Counter POS',
    desc: 'Keyboard shortcuts (F2 search), quantity steppers, item notes, discounts, and cash change calculator.',
  },
  {
    icon: <ShopOutlined />,
    title: 'Multi-Company Workspace',
    desc: 'Log in once to view all your shops, add new outlets anytime, and jump straight into any billing screen.',
  },
  {
    icon: <SnippetsOutlined />,
    title: 'Kitchen KOT & Recall',
    desc: 'Send orders to kitchen, track pending/preparing status live, and recall unpaid KOTs into the bill.',
  },
  {
    icon: <AppstoreOutlined />,
    title: 'Smart Catalog & Stock',
    desc: 'Organize categories, upload item photos, track stock left, and bulk-update or export products.',
  },
  {
    icon: <BarChartOutlined />,
    title: 'Plain-English Reports',
    desc: 'See Total Sales, Cash in Drawer, UPI + Card split, Top Selling Dishes, and Day-by-Day GST totals.',
  },
  {
    icon: <SafetyCertificateOutlined />,
    title: 'Staff Roles & Quick PIN',
    desc: 'Separate Owner, Cashier, and Kitchen logins with password or 4-digit PIN for safe counter control.',
  },
];

const STEPS = [
  {
    num: '01',
    title: 'Sign In Securely',
    desc: 'Enter your username and password (or 4-digit staff PIN) from the Sign In screen.',
  },
  {
    num: '02',
    title: 'Choose Your Company',
    desc: 'See every shop linked to your account in one clean grid — or add a new shop in seconds.',
  },
  {
    num: '03',
    title: 'Open Billing Instantly',
    desc: 'Click any company card to land directly on its POS counter, ready to bill and print.',
  },
];

/** Minimal & Clean Light Monochrome Landing Page (no mockup boxes). */
export const LandingPage = ({ onSignIn }) => {
  const rootRef = useRef(null);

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
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className="mono-shell">
      <header className="mono-nav-wrap">
        <div className="mono-nav">
          <div className="mono-brand">
            <img src="./logo.png" alt="TemptPOS" className="mono-brand__logo" />
            <div>
              <div className="mono-brand__name">TemptPOS</div>
              <div className="mono-brand__tag">Universal Billing Suite</div>
            </div>
          </div>

          <nav className="mono-nav__links" aria-label="Landing sections">
            <a href="#industries">Industries</a>
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
          </nav>

          <button type="button" className="mono-btn-primary" onClick={onSignIn}>
            Sign In <ArrowRightOutlined />
          </button>
        </div>
      </header>

      <main className="landing-main">
        {/* Minimal Centered Hero */}
        <section className="landing-hero-center">
          <span className="landing-pill hero-anim hero-anim--1">
            <span className="landing-pill__dot" aria-hidden="true" />
            Multi-Shop POS · Safe &amp; Fast Billing
          </span>
          <h1 className="landing-title hero-anim hero-anim--2">
            One Billing System.<br />
            <span>Every Shop You Run.</span>
          </h1>
          <p className="landing-sub hero-anim hero-anim--3">
            Built for Cafes, Bakeries, Maligai Stores, Electricals, and Departmental Counters.
            Sign in once, choose your company, and start billing in seconds.
          </p>

          <div className="landing-actions hero-anim hero-anim--4">
            <button type="button" className="mono-btn-primary" onClick={onSignIn}>
              Sign In to Your Shops <ArrowRightOutlined />
            </button>
            <a href="#features" className="mono-btn-ghost">
              Explore Features
            </a>
          </div>

          <div className="landing-sectors hero-anim hero-anim--4" aria-label="Supported shop types">
            {SECTORS.map((sector) => (
              <span key={sector} className="landing-sector-chip">
                {sector}
              </span>
            ))}
          </div>
        </section>

        {/* Metrics Strip */}
        <section data-reveal className="landing-metrics reveal-up" aria-label="Platform highlights">
          {HERO_METRICS.map((m) => (
            <div key={m.value} className="landing-metric">
              <div className="landing-metric__val">{m.value}</div>
              <div className="landing-metric__lbl">{m.label}</div>
            </div>
          ))}
        </section>

        {/* Industries */}
        <section id="industries" className="landing-section">
          <div data-reveal className="landing-section__head reveal-up">
            <span className="landing-section__eyebrow">Built For Every Counter</span>
            <h2 className="landing-section__title">Tailored workflows for any retail or food business</h2>
            <p className="landing-section__sub">
              Whether you manage kitchen KOTs or hardware stock, the same clean counter adapts to your shop.
            </p>
          </div>

          <div className="landing-industries">
            {INDUSTRIES.map((ind, idx) => (
              <article
                key={ind.title}
                data-reveal
                className="industry-card reveal-up"
                style={{ transitionDelay: `${idx * 70}ms` }}
              >
                <span className="industry-card__tag">{ind.tag}</span>
                <h3 className="industry-card__title">{ind.title}</h3>
                <p className="industry-card__desc">{ind.desc}</p>
                <ul className="industry-card__list">
                  {ind.points.map((pt) => (
                    <li key={pt}>
                      <CheckOutlined /> <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="landing-section">
          <div data-reveal className="landing-section__head reveal-up">
            <span className="landing-section__eyebrow">Core Modules</span>
            <h2 className="landing-section__title">Everything you need from billing to daily closing</h2>
          </div>

          <div className="landing-features">
            {FEATURES.map((f, idx) => (
              <article
                key={f.title}
                data-reveal
                className="landing-card reveal-up"
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                <span className="landing-card__icon">{f.icon}</span>
                <h3 className="landing-card__title">{f.title}</h3>
                <p className="landing-card__desc">{f.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="landing-section">
          <div data-reveal className="landing-section__head reveal-up">
            <span className="landing-section__eyebrow">Safe &amp; Fast Flow</span>
            <h2 className="landing-section__title">From sign in to live billing in 3 steps</h2>
          </div>

          <div className="landing-steps">
            {STEPS.map((s, idx) => (
              <article
                key={s.num}
                data-reveal
                className="step-card reveal-up"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="step-card__num">{s.num}</div>
                <h3 className="step-card__title">{s.title}</h3>
                <p className="step-card__desc">{s.desc}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Light-Black / Black Contrast CTA Banner */}
        <section data-reveal className="landing-cta reveal-up">
          <div>
            <div className="landing-cta__eyebrow">Ready to Bill</div>
            <h2 className="landing-cta__title">Open your shop workspace now</h2>
            <p className="landing-cta__sub">
              Sign in with your username &amp; password to view your companies and start billing immediately.
            </p>
          </div>
          <button type="button" className="landing-cta__btn" onClick={onSignIn}>
            Sign In Now <ArrowRightOutlined />
          </button>
        </section>
      </main>

      <footer className="mono-footer">
        <div className="mono-footer__left">
          <strong>TemptPOS</strong>
          <span>·</span>
          <span>Multi-Shop Billing &amp; Management</span>
        </div>
        <div className="mono-footer__right">
          <span><DatabaseOutlined /> SQLite Engine</span>
          <span>·</span>
          <span><TeamOutlined /> Role-Based Access</span>
        </div>
      </footer>
    </div>
  );
};
