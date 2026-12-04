import React from 'react';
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

const SAMPLE_BILL_ITEMS = [
  { name: 'Cold Coffee', qty: '2 x ₹120', total: '₹240' },
  { name: 'Peri Peri Fries', qty: '1 x ₹110', total: '₹110' },
  { name: 'Chicken Shawarma', qty: '1 x ₹150', total: '₹150' },
];

/** Structured, rich Light Monochrome Landing Page. */
export const LandingPage = ({ onSignIn }) => (
  <div className="mono-shell">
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
          <span className="landing-pill">Multi-Shop POS · Offline SQLite Speed</span>
          <h1 className="landing-title">
            One Billing System.<br />
            <span>Every Shop You Run.</span>
          </h1>
          <p className="landing-sub">
            Built for Cafes, Bakeries, Maligai Stores, Electricals, and Departmental Counters.
            Sign in once to view all your companies, click any outlet, and start billing in under 2 seconds.
          </p>

          <div className="landing-actions">
            <button type="button" className="mono-btn-primary" onClick={onSignIn}>
              Sign In to Your Shops <ArrowRightOutlined />
            </button>
            <a href="#features" className="mono-btn-ghost">
              Explore Features
            </a>
          </div>
        </div>

        {/* Detailed Mockup Card */}
        <aside className="landing-preview" aria-label="POS workspace and bill preview">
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
              <div className="landing-preview__shop landing-preview__shop--active">
                <div>
                  <div className="landing-preview__shop-name">TemptCafe</div>
                  <div className="landing-preview__shop-sub">Cafe & Restaurant</div>
                </div>
                <span className="landing-preview__shop-badge">Active</span>
              </div>
              <div className="landing-preview__shop">
                <div>
                  <div className="landing-preview__shop-name">Lakshmi Bakery</div>
                  <div className="landing-preview__shop-sub">Bakery & Sweets</div>
                </div>
                <span className="landing-preview__shop-badge">Open</span>
              </div>
              <div className="landing-preview__shop">
                <div>
                  <div className="landing-preview__shop-name">Velan Electricals</div>
                  <div className="landing-preview__shop-sub">Hardware & Wires</div>
                </div>
                <span className="landing-preview__shop-badge">Open</span>
              </div>
            </div>

            <div className="landing-preview__bill">
              <div className="landing-preview__bill-head">
                <span>Bill #TC-1048</span>
                <span>Table 4</span>
              </div>
              <div className="landing-preview__bill-items">
                {SAMPLE_BILL_ITEMS.map((item) => (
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
                  <strong>₹525.00</strong>
                </div>
                <span className="landing-preview__paid-pill">
                  <PrinterOutlined /> UPI + Cash
                </span>
              </div>
            </div>
          </div>
        </aside>
      </section>

      {/* Metrics Strip */}
      <section className="landing-metrics" aria-label="Platform highlights">
        {HERO_METRICS.map((m) => (
          <div key={m.value} className="landing-metric">
            <div className="landing-metric__val">{m.value}</div>
            <div className="landing-metric__lbl">{m.label}</div>
          </div>
        ))}
      </section>

      {/* Industries */}
      <section id="industries" className="landing-section">
        <div className="landing-section__head">
          <span className="landing-section__eyebrow">Built For Every Counter</span>
          <h2 className="landing-section__title">Tailored workflows for any retail or food business</h2>
          <p className="landing-section__sub">
            Whether you manage kitchen KOTs or hardware stock, the same clean counter adapts to your shop.
          </p>
        </div>

        <div className="landing-industries">
          {INDUSTRIES.map((ind) => (
            <article key={ind.title} className="industry-card">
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
        <div className="landing-section__head">
          <span className="landing-section__eyebrow">Core Modules</span>
          <h2 className="landing-section__title">Everything you need from billing to daily closing</h2>
        </div>

        <div className="landing-features">
          {FEATURES.map((f) => (
            <article key={f.title} className="landing-card">
              <span className="landing-card__icon">{f.icon}</span>
              <h3 className="landing-card__title">{f.title}</h3>
              <p className="landing-card__desc">{f.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="landing-section">
        <div className="landing-section__head">
          <span className="landing-section__eyebrow">Safe &amp; Fast Flow</span>
          <h2 className="landing-section__title">From sign in to live billing in 3 steps</h2>
        </div>

        <div className="landing-steps">
          {STEPS.map((s) => (
            <article key={s.num} className="step-card">
              <div className="step-card__num">{s.num}</div>
              <h3 className="step-card__title">{s.title}</h3>
              <p className="step-card__desc">{s.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Dark Monochrome CTA Banner */}
      <section className="landing-cta">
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
