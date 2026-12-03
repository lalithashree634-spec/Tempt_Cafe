import React from 'react';
import { Card, Col, Progress, Row, Space, Typography } from 'antd';
import { formatCurrency } from '../../../js/utils/billing.js';
/** Payment tally, financial breakdown, sales channels, and hourly sales bars. */
export const SalesOverviewTab = ({ report, currencySymbol, maxHourlyTotal, }) => {
    const payShare = (amount) => report.totalCollected > 0 ? Math.round((amount / report.totalCollected) * 100) : 0;
    return (<Row gutter={[14, 14]}>
      <Col xs={24} md={12}>
        <Card title="Payment Collection Tally" size="small">
          <Space direction="vertical" className="w-full" size={12}>
            <div>
              <div className="report-tally-row">
                <span>Cash in Drawer</span>
                <strong>{formatCurrency(report.cashTotal, currencySymbol)}</strong>
              </div>
              <Progress percent={payShare(report.cashTotal)} size="small" strokeColor="var(--accent)" trailColor="var(--bg-hover)"/>
            </div>
            <div>
              <div className="report-tally-row">
                <span>UPI / QR</span>
                <strong>{formatCurrency(report.upiTotal, currencySymbol)}</strong>
              </div>
              <Progress percent={payShare(report.upiTotal)} size="small" strokeColor="var(--text-secondary)" trailColor="var(--bg-hover)"/>
            </div>
            <div>
              <div className="report-tally-row">
                <span>Card</span>
                <strong>{formatCurrency(report.cardTotal, currencySymbol)}</strong>
              </div>
              <Progress percent={payShare(report.cardTotal)} size="small" strokeColor="var(--text-muted)" trailColor="var(--bg-hover)"/>
            </div>
          </Space>
        </Card>
      </Col>

      <Col xs={24} md={12}>
        <Card title="Financial Summary & Channels" size="small">
          <div className="report-fin-list">
            <div className="report-fin-row">
              <span>Gross Item Sales</span>
              <span>{formatCurrency(report.grossSubtotal, currencySymbol)}</span>
            </div>
            <div className="report-fin-row report-fin-row--sec">
              <span>Less: Discounts</span>
              <span>−{formatCurrency(report.totalDiscount, currencySymbol)}</span>
            </div>
            <div className="report-fin-row">
              <span>Net Taxable Sales</span>
              <strong>{formatCurrency(report.netTaxable, currencySymbol)}</strong>
            </div>
            <div className="report-fin-row report-fin-row--sec">
              <span>Add: CGST + SGST</span>
              <span>+{formatCurrency(report.totalTax, currencySymbol)}</span>
            </div>
            <div className="report-fin-row report-fin-row--muted">
              <span>Round Off</span>
              <span>{report.totalRoundOff.toFixed(2)}</span>
            </div>
            <div className="report-fin-total">
              <span>Total Collected</span>
              <span>{formatCurrency(report.totalCollected, currencySymbol)}</span>
            </div>
            {report.voidedCount > 0 && (<div className="report-fin-row report-fin-row--muted kpi-sub">
                <span>Voided Bills ({report.voidedCount})</span>
                <span>{formatCurrency(report.voidedTotal, currencySymbol)}</span>
              </div>)}

            <div className="report-channels">
              {['dine-in', 'takeaway', 'delivery'].map((type) => (<div key={type} className="report-channel-box">
                  <div className="report-channel-box__label">
                    {type} ({report.orderTypeBreakdown[type].count})
                  </div>
                  <div className="report-channel-box__val">
                    {formatCurrency(report.orderTypeBreakdown[type].total, currencySymbol)}
                  </div>
                </div>))}
            </div>
          </div>
        </Card>
      </Col>

      <Col xs={24}>
        <Card title="Hourly Sales Trend" size="small">
          {report.hourlyBuckets.length === 0 ? (<Typography.Text type="secondary" className="owner-gate__desc">
              No completed bills in this range.
            </Typography.Text>) : (<div className="report-hourly-list">
              {report.hourlyBuckets.map((h) => {
                const widthPct = Math.max(4, Math.round((h.total / maxHourlyTotal) * 100));
                return (<div key={h.hour} className="report-hourly-row">
                    <span className="report-hourly-row__label">{h.label}</span>
                    <Progress percent={widthPct} showInfo={false} size="small" strokeColor="var(--accent)" trailColor="var(--bg-elevated)" className="report-hourly-progress"/>
                    <span className="report-hourly-row__val">
                      {formatCurrency(h.total, currencySymbol)} ({h.bills})
                    </span>
                  </div>);
            })}
            </div>)}
        </Card>
      </Col>
    </Row>);
};
