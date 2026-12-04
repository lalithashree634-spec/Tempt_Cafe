import React, { useEffect, useRef, useState } from 'react';
import {
  AppstoreOutlined,
  ArrowRightOutlined,
  BarChartOutlined,
  CheckOutlined,
  DatabaseOutlined,
  PrinterOutlined,
  SafetyCertificateOutlined,
  ShopOutlined,
  SnippetsOutlined,
  TeamOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import '../../styles/landing.scss';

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

const PREVIEW_SHOPS = [
  {
    name: 'TemptCafe',
    sub: 'Cafe & Restaurant',
    billNo: 'Bill #TC-1048',
    tag: 'Table 4',
    total: '₹525.00',
    pay: 'UPI + Cash',
    items: [
      { name: 'Cold Coffee', qty: '2 x ₹120', total: '₹240' },
      { name: 'Peri Peri Fries', qty: '1 x ₹110', total: '₹110' },
      { name: 'Chicken Shawarma', qty: '1 x ₹150', total: '₹150' },
    ],
  },
  {
    name: 'Lakshmi Bakery',
    sub: 'Bakery & Sweets',
    billNo: 'Bill #LB-219',
    tag: 'Counter 1',
    total: '₹410.00',
    pay: 'Cash',
    items: [
      { name: 'Black Forest Pastry', qty: '2 x ₹95', total: '₹190' },
      { name: 'Butter Croissant', qty: '2 x ₹60', total: '₹120' },
      { name: 'Plum Cake 250g', qty: '1 x ₹100', total: '₹100' },
    ],
  },
  {
    name: 'Velan Electricals',
    sub: 'Hardware & Wires',
    billNo: 'Bill #VE-804',
    tag: 'GST Bill',
    total: '₹1,480.00',
    pay: 'UPI',
    items: [
      { name: '1.5mm Copper Coil', qty: '1 x ₹920', total: '₹920' },
      { name: 'Modular Switch 6A', qty: '4 x ₹85', total: '₹340' },
      { name: 'LED Bulb 12W', qty: '2 x ₹110', total: '₹220' },
    ],
  },
];

/** Structured Light-Grey, Grey, Light-Black & Black Landing Page with smooth animations. */
export const LandingPage = ({ onSignIn }) => {
  const rootRef = useRef(null);
  const [previewIdx, setPreviewIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setPreviewIdx((prev) => (prev + 1) % PREVIEW_SHOPS.length);
    }, 3400);
    return () => clearInterval(timer);
  }, []);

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

  const activePreview = PREVIEW_SHOPS[previewIdx];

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
        {/* Hero Split */}
        <section className="landing-split">
          <div className="landing-hero">
            <span className="landing-pill hero-anim hero-anim--1">
              <span className="landing-pill__dot" aria-hidden="true" />
              Multi-Shop POS · Offline SQLite Speed
            </span>
            <h1 className="landing-title hero-anim hero-anim--2">
              One Billing System.<br />
              <span>Every Shop You Run.</span>
            </h1>
            <p className="landing-sub hero-anim hero-anim--3">
              Built for Cafes, Bakeries, Maligai Stores, Electricals, and Departmental Counters.
              Sign in once to view all your companies, click any outlet, and start billing in under 2 seconds.
            </p>

            <div className="landing-actions hero-anim hero-anim--4">
              <button type="button" className="mono-btn-primary" onClick={onSignIn}>
                Sign In to Your Shops <ArrowRightOutlined />
              </button>
              <a href="#features" className="mono-btn-ghost">
                Explore Features
              </a>
            </div>
          </div>

          {/* Interactive Animated Mockup Card */}
          <aside className="landing-preview hero-anim hero-anim--3" aria-label="POS workspace and bill preview">
            <div className="landing-preview__bar">
              <div className="landing-preview__dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="landing-preview__label">Live Counter Preview</span>
            </div>

            <div className="landing-preview__split">
              <div className="landing-preview__shops">
                <div className="landing-preview__mini-title">Your Companies</div>
                {PREVIEW_SHOPS.map((shop, idx) => {
                  const isActive = idx === previewIdx;
                  return (
                    <button
                      key={shop.name}
                      type="button"
                      onClick={() => setPreviewIdx(idx)}
                      className={`landing-preview__shop ${isActive ? 'landing-preview__shop--active' : ''}`}
                    >
                      <div>
                        <div className="landing-preview__shop-name">{shop.name}</div>
                        <div className="landing-preview__shop-sub">{shop.sub}</div>
                      </div>
                      <span className="landing-preview__shop-badge">
                        {isActive ? 'Active' : 'Open'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div key={activePreview.name} className="landing-preview__bill landing-preview__bill--swap">
                <div className="landing-preview__bill-head">
                  <span>{activePreview.billNo}</span>
                  <span>{activePreview.tag}</span>
                </div>
                <div className="landing-preview__bill-items">
                  {activePreview.items.map((item) => (
                    <div key={item.name} className="landing-preview__bill-row">
                      <div>
                        <div className="landing-preview__bill-name">{item.name}</div>
                        <div className="landing-preview__bill-qty">{item.qty}</div>
                      </div>
                      <strong>{item.total}</strong>
                    </div>
                  ))}
                </div>
                <div className="landing-preview__bill-foot">
                  <div>
                    <span>Total (incl. GST)</span>
                    <strong>{activePreview.total}</strong>
                  </div>
                  <span className="landing-preview__paid-pill">
                    <PrinterOutlined /> {activePreview.pay}
                  </span>
                </div>
              </div>
            </div>
          </aside>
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
