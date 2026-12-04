import React from 'react';
import {
  ArrowRightOutlined,
  BarChartOutlined,
  DatabaseOutlined,
  ShopOutlined,
  ThunderboltOutlined,
} from '@ant-design/icons';
import '../../styles/landing.scss';

const FEATURES = [
  {
    icon: <ThunderboltOutlined />,
    title: 'Instant Counter Billing',
    desc: 'Fast touch grid, split payments, held bills, and 58mm/80mm thermal receipts.',
  },
  {
    icon: <ShopOutlined />,
    title: 'Multi-Company Ready',
    desc: 'Sign in once, view all your shops, and jump straight into any billing counter.',
  },
  {
    icon: <DatabaseOutlined />,
    title: 'Local SQLite Speed',
    desc: 'Zero-lag offline-capable database with one-click JSON backup and restore.',
  },
  {
    icon: <BarChartOutlined />,
    title: 'Clear Owner Reports',
    desc: 'Plain-English daily sales, cash vs UPI breakdown, top items, and GST summary.',
  },
];

const SECTORS = [
  'Cafe & Restaurant',
  'Bakery & Sweets',
  'Maligai / Grocery',
  'Electrical & Hardware',
  'Departmental Store',
];

const PREVIEW_SHOPS = [
  { name: 'TemptCafe', sub: 'Cafe & Restaurant · Counter 1', badge: 'Open Billing →', active: true },
  { name: 'Sri Lakshmi Bakery', sub: 'Bakery & Sweets · Main Road', badge: 'Ready', active: false },
  { name: 'Velan Electricals', sub: 'Electrical & Hardware', badge: 'Ready', active: false },
];

/** Light monochrome (black, light-black, grey, light-grey) landing page with Sign In entry. */
export const LandingPage = ({ onSignIn }) => (
  <div className="mono-shell">
    <header className="mono-nav">
      <div className="mono-brand">
        <img src="./logo.png" alt="TemptPOS" className="mono-brand__logo" />
        <div>
          <div className="mono-brand__name">TemptPOS</div>
          <div className="mono-brand__tag">Universal Billing Suite</div>
        </div>
      </div>

      <button type="button" className="mono-btn-primary" onClick={onSignIn}>
        Sign In <ArrowRightOutlined />
      </button>
    </header>

    <main className="landing-main">
      <div className="landing-split">
        <section className="landing-hero">
          <span className="landing-pill">Safe · Fast · Multi-Shop Billing</span>
          <h1 className="landing-title">
            One POS.<br />
            <span>Every Counter.</span>
          </h1>
          <p className="landing-sub">
            Sign in with your username and password to see all your shops in one clean screen,
            pick an outlet, and start billing in seconds.
          </p>

          <div className="landing-actions">
            <button type="button" className="mono-btn-primary" onClick={onSignIn}>
              Sign In to Your Shops <ArrowRightOutlined />
            </button>
          </div>

          <div className="landing-sectors" aria-label="Supported shop types">
            {SECTORS.map((sector) => (
              <span key={sector} className="landing-sector-chip">
                {sector}
              </span>
            ))}
          </div>
        </section>

        <aside className="landing-preview" aria-label="Multi-company workspace preview">
          <div className="landing-preview__bar">
            <div className="landing-preview__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <span className="landing-preview__label">Workspace Switcher</span>
          </div>

          <div className="landing-preview__shops">
            {PREVIEW_SHOPS.map((shop) => (
              <div
                key={shop.name}
                className={`landing-preview__shop ${shop.active ? 'landing-preview__shop--active' : ''}`}
              >
                <div>
                  <div className="landing-preview__shop-name">{shop.name}</div>
                  <div className="landing-preview__shop-sub">{shop.sub}</div>
                </div>
                <span className="landing-preview__shop-badge">{shop.badge}</span>
              </div>
            ))}
          </div>

          <div className="landing-preview__stats">
            <div className="landing-preview__stat">
              <div>Billing</div>
              <div>&lt; 2 sec</div>
            </div>
            <div className="landing-preview__stat">
              <div>Engine</div>
              <div>SQLite</div>
            </div>
            <div className="landing-preview__stat">
              <div>Access</div>
              <div>Role Safe</div>
            </div>
          </div>
        </aside>
      </div>

      <section className="landing-grid" aria-label="Key capabilities">
        {FEATURES.map((f) => (
          <article key={f.title} className="landing-card">
            <span className="landing-card__icon">{f.icon}</span>
            <h2 className="landing-card__title">{f.title}</h2>
            <p className="landing-card__desc">{f.desc}</p>
          </article>
        ))}
      </section>
    </main>

    <footer className="mono-footer">
      <span>TemptPOS · Light Monochrome Workspace</span>
      <span>SQLite Local Engine</span>
    </footer>
  </div>
);
