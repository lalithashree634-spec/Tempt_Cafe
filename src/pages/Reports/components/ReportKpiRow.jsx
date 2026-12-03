import React from 'react';
import { formatCurrency } from '../../../js/utils/billing.js';

/** Compact single-line KPI summary strip for the selected reporting period. */
export const ReportKpiRow = ({ report, currencySymbol }) => (
  <div className="kpi-row">
    <div className="kpi-item">
      <span className="kpi-item__label">Collected</span>
      <span className="kpi-item__value">
        {formatCurrency(report.totalCollected, currencySymbol)}
      </span>
      <span className="kpi-item__sub">
        Net {formatCurrency(report.netTaxable, currencySymbol)}
      </span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Paid Bills</span>
      <span className="kpi-item__value">{report.paidCount}</span>
      <span className="kpi-item__sub">
        Avg {formatCurrency(report.avgBill, currencySymbol)}
        {report.voidedCount > 0 ? ` · ${report.voidedCount} void` : ''}
      </span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Est. Profit</span>
      <span className="kpi-item__value">
        {formatCurrency(report.estGrossProfit, currencySymbol)}
      </span>
      <span className="kpi-item__sub">{report.profitMarginPct}% margin</span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">GST</span>
      <span className="kpi-item__value">
        {formatCurrency(report.totalTax, currencySymbol)}
      </span>
      <span className="kpi-item__sub">
        Disc {formatCurrency(report.totalDiscount, currencySymbol)}
      </span>
    </div>
  </div>
);
