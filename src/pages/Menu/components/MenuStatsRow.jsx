import React from 'react';

/** Compact single-line KPI strip above Product & Category master tables. */
export const MenuStatsRow = ({ total, activeCount, lowOrOutCount, avgMargin }) => (
  <div className="kpi-row">
    <div className="kpi-item">
      <span className="kpi-item__label">Products</span>
      <span className="kpi-item__value">{total}</span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Active POS</span>
      <span className="kpi-item__value">{activeCount}</span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Low / Out Stock</span>
      <span className="kpi-item__value">{lowOrOutCount}</span>
    </div>
    <div className="kpi-item">
      <span className="kpi-item__label">Avg Margin</span>
      <span className="kpi-item__value">{avgMargin}%</span>
    </div>
  </div>
);
