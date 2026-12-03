import React from 'react';
import { Button } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
/** Compact top bar rendered on mobile and tablet viewports. */
export const MobileTopbar = ({ shopName, activeLabel, showKotPill, activeKotCount, onOpenMenu, onOpenKot, }) => (<header className="mobile-topbar">
    <div className="mobile-topbar__brand">
      <Button size="small" icon={<MenuOutlined />} aria-label="Open menu" onClick={onOpenMenu}/>
      <img src="./logo.png" alt={shopName} className="mobile-topbar__logo"/>
      <span>{activeLabel}</span>
      {showKotPill && activeKotCount > 0 && (<button type="button" className="mobile-kot-pill" onClick={onOpenKot}>
          KOT {activeKotCount}
        </button>)}
    </div>
  </header>);
