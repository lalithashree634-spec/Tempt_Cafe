import React from 'react';
import { formatCurrency } from '../../../js/utils/billing.js';

/** Plain-English single-line KPI summary strip for Sales Reports. */
export const ReportKpiRow = ({ report, currencySymbol }) => (
  <div className="kpi-row">
    <div className="kpi-item">
      <span className="kpi-item__label">Total Sales</span>
      <span className="kpi-item__value">
        {formatCurrency(report.totalCollected, currencySymbol)}
      </span>
      <span className="kpi-item__sub">
        {report.totalDiscount > 0 ? `After ${formatCurrency(report.totalDiscount, currencySymbol)} disc` : 'All bills'}
      </span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Total Bills</span>
      <span className="kpi-item__value">{report.paidCount}</span>
      <span className="kpi-item__sub">
        Avg {formatCurrency(report.avgBill, currencySymbol)} / bill
      </span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Cash</span>
      <span className="kpi-item__value">
        {formatCurrency(report.cashTotal, currencySymbol)}
      </span>
      <span className="kpi-item__sub">In drawer</span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">UPI + Card</span>
      <span className="kpi-item__value">
        {formatCurrency(report.upiTotal + report.cardTotal, currencySymbol)}
      </span>
      <span className="kpi-item__sub">
        UPI {formatCurrency(report.upiTotal, currencySymbol)}
      </span>
    </div>
  </div>
);
