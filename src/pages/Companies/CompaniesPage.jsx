import React, { useEffect, useState } from 'react';
import { Form, Input, Modal, Select, Spin, message } from 'antd';
import { ArrowRightOutlined, LogoutOutlined, PlusOutlined } from '@ant-design/icons';
import { companiesApi } from '../../js/services/api.js';
import '../../styles/landing.scss';

const BUSINESS_TYPES = [
  'Cafe & Restaurant',
  'Bakery & Sweets',
  'Maligai / Grocery',
  'Electrical & Hardware',
  'Departmental Store',
  'Other Retail',
];

const LOCAL_COMPANIES_KEY = 'temptcafe_companies_v1';

function loadCachedCompanies(fallbackName) {
  try {
    const raw = localStorage.getItem(LOCAL_COMPANIES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // Ignore storage error
  }
  return [
    {
      id: 'comp-default',
      name: fallbackName || 'TemptCafe',
      businessType: 'Cafe & Restaurant',
      phone: '',
      address: '',
      logo: './logo.png',
      active: true,
    },
  ];
}

/** Monochrome company/outlet selector shown right after login. */
export const CompaniesPage = ({ user, defaultShopName, onSelectCompany, onLogout }) => {
  const [companies, setCompanies] = useState(() => loadCachedCompanies(defaultShopName));
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    let cancelled = false;
    companiesApi
      .list()
      .then((res) => {
        if (!cancelled && Array.isArray(res?.companies) && res.companies.length > 0) {
          setCompanies(res.companies);
          try {
            localStorage.setItem(LOCAL_COMPANIES_KEY, JSON.stringify(res.companies));
          } catch {
            // Ignore storage error
          }
        }
      })
      .catch(() => {
        // Keep cached list if offline
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleCreateCompany = async (values) => {
    setSaving(true);
    try {
      const res = await companiesApi.save({
        name: values.name,
        businessType: values.businessType,
        phone: values.phone || '',
        address: values.address || '',
      });
      if (res?.company) {
        const next = [...companies, res.company];
        setCompanies(next);
        try {
          localStorage.setItem(LOCAL_COMPANIES_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        message.success(`${res.company.name} added`);
        setModalOpen(false);
        form.resetFields();
      }
    } catch (err) {
      message.error(err?.message || 'Could not save company');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mono-shell">
      <header className="mono-nav">
        <div className="mono-brand">
          <img src="./logo.png" alt="TemptPOS" className="mono-brand__logo" />
          <div>
            <div className="mono-brand__name">TemptPOS</div>
            <div className="mono-brand__tag">
              {user?.name || user?.username} · {String(user?.role || 'staff').toUpperCase()}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          {user?.role === 'owner' && (
            <button type="button" className="mono-btn-primary" onClick={() => setModalOpen(true)}>
              <PlusOutlined /> Add Company
            </button>
          )}
          <button type="button" className="mono-btn-ghost" onClick={onLogout}>
            <LogoutOutlined /> Sign Out
          </button>
        </div>
      </header>

      <main className="companies-main">
        <div className="companies-head">
          <div>
            <div className="companies-head__eyebrow">Your Workspaces</div>
            <h1 className="companies-head__title">Select a Company to Open Billing</h1>
            <p className="companies-head__sub">
              Click any company card below to jump straight into its POS counter.
            </p>
          </div>
        </div>

        {loading && companies.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center' }}>
            <Spin />
          </div>
        ) : (
          <div className="companies-grid">
            {companies.map((company) => (
              <button
                key={company.id}
                type="button"
                className="company-card"
                onClick={() => onSelectCompany(company)}
              >
                <div>
                  <div className="company-card__top">
                    <div className="company-card__identity">
                      <img
                        src={company.logo || './logo.png'}
                        alt={company.name}
                        className="company-card__logo"
                      />
                      <div>
                        <div className="company-card__name">{company.name}</div>
                        <span className="company-card__type">{company.businessType}</span>
                      </div>
                    </div>
                  </div>

                  {(company.phone || company.address) && (
                    <div className="company-card__meta" style={{ marginTop: 14 }}>
                      {company.phone && <span>{company.phone}</span>}
                      {company.address && <span>{company.address}</span>}
                    </div>
                  )}
                </div>

                <div className="company-card__foot">
                  <span className="company-card__status">Ready</span>
                  <span>
                    Open Billing <ArrowRightOutlined />
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}
      </main>

      <Modal
        title="Add New Company / Shop"
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={saving}
        okText="Save Company"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleCreateCompany}
          initialValues={{ businessType: 'Cafe & Restaurant' }}
        >
          <Form.Item
            label="Company / Shop Name"
            name="name"
            rules={[{ required: true, message: 'Enter company name' }]}
          >
            <Input placeholder="e.g. Sri Lakshmi Bakery" />
          </Form.Item>
          <Form.Item label="Business Type" name="businessType">
            <Select options={BUSINESS_TYPES.map((t) => ({ label: t, value: t }))} />
          </Form.Item>
          <Form.Item label="Phone (Optional)" name="phone">
            <Input placeholder="e.g. +91 98765 43210" />
          </Form.Item>
          <Form.Item label="Address / City (Optional)" name="address">
            <Input placeholder="e.g. Anna Nagar, Chennai" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
