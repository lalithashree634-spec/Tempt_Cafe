import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { App as AntdApp, ConfigProvider, Drawer, theme, message } from 'antd';
import { AppstoreOutlined, BarChartOutlined, FileTextOutlined, SettingOutlined, ShopOutlined, SnippetsOutlined, } from '@ant-design/icons';
import dayjs from 'dayjs';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { PosProvider, usePos } from './context/PosContext.jsx';
import { Loader } from './components/common/Loader.jsx';
import { KotNoticeListener } from './components/layout/KotNoticeListener.jsx';
import { MobileTopbar } from './components/layout/MobileTopbar.jsx';
import { SidebarNav } from './components/layout/SidebarNav.jsx';
import { LandingPage } from './pages/Landing/LandingPage.jsx';
import { CompaniesPage } from './pages/Companies/CompaniesPage.jsx';
import { LoginPage } from './pages/Auth/LoginPage.jsx';
import { PosPage } from './pages/Pos/PosPage.jsx';
import { KotPage } from './pages/Kot/KotPage.jsx';
import { OrdersPage } from './pages/Orders/OrdersPage.jsx';
import { MenuPage } from './pages/Menu/MenuPage.jsx';
import { ReportsPage } from './pages/Reports/ReportsPage.jsx';
import { SettingsPage } from './pages/Settings/SettingsPage.jsx';
import { deriveThemeCssVars, resolveThemeConfig } from './js/utils/themes.js';
const NAV_ITEMS = [
    { key: 'pos', path: '/pos', label: 'POS Billing', icon: <ShopOutlined />, roles: ['owner', 'cashier'] },
    { key: 'kot', path: '/kot', label: 'Kitchen KOT', icon: <SnippetsOutlined />, roles: ['owner', 'cashier', 'kitchen'] },
    { key: 'orders', path: '/orders', label: 'Order History', icon: <FileTextOutlined />, roles: ['owner', 'cashier'] },
    { key: 'menu', path: '/products', label: 'Products', icon: <AppstoreOutlined />, roles: ['owner'] },
    { key: 'reports', path: '/reports', label: 'Sales Reports', icon: <BarChartOutlined />, roles: ['owner'] },
    { key: 'settings', path: '/settings', label: 'Settings', icon: <SettingOutlined />, roles: ['owner'] },
];
const ACTIVE_COMPANY_KEY = 'temptcafe_active_company_v1';
const AppShell = () => {
    const { user, checkingAuth, logout } = useAuth();
    const { settings, updateSettings, orders, kotTickets, lastKotNotice } = usePos();
    const location = useLocation();
    const navigate = useNavigate();
    const [activeCompany, setActiveCompany] = useState(() => {
        try {
            const raw = sessionStorage.getItem(ACTIVE_COMPANY_KEY);
            return raw ? JSON.parse(raw) : null;
        }
        catch {
            return null;
        }
    });
    const visibleNavItems = useMemo(() => {
        const userRole = user?.role || 'cashier';
        return NAV_ITEMS.filter((item) => item.roles.includes(userRole));
    }, [user?.role]);
    const defaultRoute = useMemo(() => {
        const params = new URLSearchParams(location.search);
        if (params.get('view') === 'kds')
            return '/kot';
        return user?.role === 'kitchen' ? '/kot' : '/pos';
    }, [location.search, user?.role]);
    const activeTab = useMemo(() => {
        const matched = visibleNavItems.find((item) => item.path === location.pathname);
        return matched?.key || visibleNavItems[0]?.key || 'pos';
    }, [visibleNavItems, location.pathname]);
    const [mobileNavOpen, setMobileNavOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(() => {
        try {
            return localStorage.getItem('temptcafe_sidebar_collapsed') === '1';
        }
        catch {
            return false;
        }
    });
    const toggleSidebarCollapse = () => {
        setSidebarCollapsed((prev) => {
            const next = !prev;
            try {
                localStorage.setItem('temptcafe_sidebar_collapsed', next ? '1' : '0');
            }
            catch {
                // Ignore storage error
            }
            return next;
        });
    };
    const resolvedTheme = useMemo(() => resolveThemeConfig(settings.theme), [settings.theme]);
    const cssVars = useMemo(() => deriveThemeCssVars(resolvedTheme), [resolvedTheme]);
    const antdTheme = useMemo(() => ({
        algorithm: resolvedTheme.mode === 'dark' ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
            fontFamily: "'Plus Jakarta Sans', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            colorPrimary: resolvedTheme.primaryColor,
            colorLink: resolvedTheme.textPrimary,
            colorLinkHover: '#32CD32',
            colorBgBase: resolvedTheme.bgSurface,
            colorBgLayout: resolvedTheme.bgBase,
            colorBgContainer: resolvedTheme.bgSurface,
            colorBgElevated: resolvedTheme.bgSurface,
            colorBorder: cssVars['--border-color'],
            colorBorderSecondary: cssVars['--border-color'],
            colorText: resolvedTheme.textPrimary,
            colorTextSecondary: cssVars['--text-secondary'],
            controlHeight: 40,
            controlHeightSM: 26,
            borderRadius: 4,
            borderRadiusLG: 6,
            borderRadiusSM: 3,
            borderRadiusXS: 2,
            wireframe: false,
        },
    }), [resolvedTheme, cssVars]);
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const pairParam = params.get('pair')?.trim().toUpperCase();
        if (pairParam && pairParam !== settings.kotPairingCode) {
            updateSettings({ ...settings, kotPairingCode: pairParam });
        }
    }, []); // eslint-disable-line react-hooks/exhaustive-deps
    const activeKotCount = useMemo(() => kotTickets.filter((k) => k.status === 'pending' || k.status === 'preparing').length, [kotTickets]);
    useLayoutEffect(() => {
        const rootStyle = document.documentElement.style;
        for (const [k, v] of Object.entries(cssVars)) {
            rootStyle.setProperty(k, v);
        }
        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute('content', resolvedTheme.bgSurface);
        }
    }, [cssVars, resolvedTheme.bgSurface]);
    const todayStats = useMemo(() => {
        const today = dayjs();
        const todayPaid = orders.filter((o) => o.status === 'completed' && dayjs(o.createdAt).isSame(today, 'day'));
        return {
            count: todayPaid.length,
            total: todayPaid.reduce((s, o) => s + o.total, 0),
        };
    }, [orders]);
    const applyQuickPreset = (preset) => {
        updateSettings({ ...settings, theme: preset.config });
        message.success(`Theme: ${preset.name}`);
    };
    const handleSelectTab = (key) => {
        const target = visibleNavItems.find((item) => item.key === key);
        if (target) {
            navigate(target.path);
        }
        setMobileNavOpen(false);
    };
    const handleSelectCompany = (company) => {
        setActiveCompany(company);
        try {
            sessionStorage.setItem(ACTIVE_COMPANY_KEY, JSON.stringify(company));
        }
        catch {
            // Ignore storage error
        }
        if (company?.name && company.name !== settings.shopName && user?.role === 'owner') {
            updateSettings({
                ...settings,
                shopName: company.name,
                ...(company.phone ? { phone: company.phone } : {}),
                ...(company.address ? { address: company.address } : {}),
            });
        }
        navigate(user?.role === 'kitchen' ? '/kot' : '/pos', { replace: true });
    };
    const handleSwitchCompany = () => {
        setActiveCompany(null);
        try {
            sessionStorage.removeItem(ACTIVE_COMPANY_KEY);
        }
        catch {
            // Ignore storage error
        }
        setMobileNavOpen(false);
        navigate('/companies', { replace: true });
    };
    const handleLogout = () => {
        setActiveCompany(null);
        try {
            sessionStorage.removeItem(ACTIVE_COMPANY_KEY);
        }
        catch {
            // Ignore storage error
        }
        logout();
        setMobileNavOpen(false);
        navigate('/', { replace: true });
    };
    const activeLabel = visibleNavItems.find((i) => i.key === activeTab)?.label ?? settings.shopName;
    const sharedSidebarProps = {
        shopName: settings.shopName,
        userName: user?.name,
        userRole: user?.role,
        canAccessSettings: user?.role === 'owner',
        currencySymbol: settings.currencySymbol,
        navItems: visibleNavItems,
        activeTab,
        activeKotCount,
        activePresetId: resolvedTheme.presetId,
        todayStats,
        onSelectTab: handleSelectTab,
        onToggleCollapse: toggleSidebarCollapse,
        onApplyPreset: applyQuickPreset,
        onSwitchCompany: handleSwitchCompany,
        onLogout: handleLogout,
    };
    const canAccess = (key) => visibleNavItems.some((item) => item.key === key);
    if (checkingAuth) {
        return (<ConfigProvider theme={antdTheme}>
        <AntdApp>
          <Loader variant="fullscreen"/>
        </AntdApp>
      </ConfigProvider>);
    }
    if (!user) {
        return (<ConfigProvider theme={antdTheme}>
        <AntdApp>
          <Routes>
            <Route path="/" element={<LandingPage onSignIn={() => navigate('/login')}/>}/>
            <Route path="/login" element={<LoginPage shopName={settings.shopName} onBack={() => navigate('/')}/>}/>
            <Route path="*" element={<Navigate to="/" replace/>}/>
          </Routes>
        </AntdApp>
      </ConfigProvider>);
    }
    const isKdsDirect = new URLSearchParams(location.search).get('view') === 'kds';
    if (!activeCompany && !isKdsDirect) {
        return (<ConfigProvider theme={antdTheme}>
        <AntdApp>
          <Routes>
            <Route path="/companies" element={<CompaniesPage user={user} defaultShopName={settings.shopName} onSelectCompany={handleSelectCompany} onLogout={handleLogout}/>}/>
            <Route path="*" element={<Navigate to="/companies" replace/>}/>
          </Routes>
        </AntdApp>
      </ConfigProvider>);
    }
    return (<ConfigProvider theme={antdTheme}>
      <AntdApp>
        <KotNoticeListener notice={lastKotNotice}/>
        <div className={`app-shell ${sidebarCollapsed ? 'app-shell--collapsed' : ''}`}>
          <aside className="app-sidebar">
            <SidebarNav {...sharedSidebarProps} collapsed={sidebarCollapsed}/>
          </aside>

          <div className="app-content">
            <MobileTopbar shopName={settings.shopName} activeLabel={activeLabel} showKotPill={activeTab !== 'kot'} activeKotCount={activeKotCount} onOpenMenu={() => setMobileNavOpen(true)} onOpenKot={() => navigate('/kot')}/>

            <main className="app-main">
              <Routes>
                <Route path="/companies" element={<CompaniesPage user={user} defaultShopName={settings.shopName} onSelectCompany={handleSelectCompany} onLogout={handleLogout}/>}/>
                <Route path="/login" element={<Navigate to={defaultRoute} replace/>}/>
                <Route path="/" element={<Navigate to={defaultRoute} replace/>}/>
                <Route path="/pos" element={canAccess('pos') ? <PosPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="/kot" element={canAccess('kot') ? <KotPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="/orders" element={canAccess('orders') ? <OrdersPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="/products" element={canAccess('menu') ? <MenuPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="/reports" element={canAccess('reports') ? <ReportsPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="/settings" element={canAccess('settings') ? <SettingsPage /> : <Navigate to={defaultRoute} replace/>}/>
                <Route path="*" element={<Navigate to={defaultRoute} replace/>}/>
              </Routes>
            </main>
          </div>

          <Drawer open={mobileNavOpen} onClose={() => setMobileNavOpen(false)} placement="left" width={246} closable={false} classNames={{ body: 'mobile-drawer-body' }}>
            <SidebarNav {...sharedSidebarProps} collapsed={false} isDrawer/>
          </Drawer>
        </div>
      </AntdApp>
    </ConfigProvider>);
};
export const App = () => (<BrowserRouter>
    <AuthProvider>
      <PosProvider>
        <AppShell />
      </PosProvider>
    </AuthProvider>
  </BrowserRouter>);
export default App;
