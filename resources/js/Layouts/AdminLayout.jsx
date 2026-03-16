import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

const adminNav = [
    { label: 'Dashboard',  href: 'admin.dashboard',   icon: '⊡' },
    { label: 'Products',   href: 'admin.products.index', icon: '👟' },
    { label: 'Inventory',  href: 'admin.inventory.index', icon: '📦' },
    { label: 'Orders',     href: 'admin.orders.index', icon: '📋' },
];

export default function AdminLayout({ children, title = '' }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className={`rf-admin-layout ${collapsed ? 'rf-admin-layout--collapsed' : ''}`}>
            {/* ── Sidebar ── */}
            <aside className="rf-sidebar">
                <div className="rf-sidebar__header">
                    <span className="rf-sidebar__logo-icon">◆</span>
                    {!collapsed && <span className="rf-sidebar__logo-text">RareFinds</span>}
                    <button
                        className="rf-sidebar__collapse-btn"
                        onClick={() => setCollapsed(!collapsed)}
                        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                    >
                        {collapsed ? '→' : '←'}
                    </button>
                </div>

                <nav className="rf-sidebar__nav">
                    {adminNav.map((item) => (
                        <Link
                            key={item.href}
                            href={route(item.href)}
                            className={`rf-sidebar__link ${route().current(item.href) ? 'rf-sidebar__link--active' : ''}`}
                        >
                            <span className="rf-sidebar__icon">{item.icon}</span>
                            {!collapsed && <span className="rf-sidebar__label">{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="rf-sidebar__footer">
                    <Link href={route('home')} className="rf-sidebar__link">
                        <span className="rf-sidebar__icon">🏠</span>
                        {!collapsed && <span className="rf-sidebar__label">View Shop</span>}
                    </Link>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="rf-sidebar__link rf-sidebar__link--danger"
                    >
                        <span className="rf-sidebar__icon">⏻</span>
                        {!collapsed && <span className="rf-sidebar__label">Logout</span>}
                    </Link>
                </div>
            </aside>

            {/* ── Main Area ── */}
            <div className="rf-admin-main">
                <header className="rf-admin-topbar">
                    <div className="rf-admin-topbar__title">
                        <h1>{title}</h1>
                    </div>
                    <div className="rf-admin-topbar__user">
                        <span className="rf-badge rf-badge--admin">Admin</span>
                        <span className="rf-admin-topbar__username">
                            {user?.first_name} {user?.last_name}
                        </span>
                    </div>
                </header>

                <main className="rf-admin-content">
                    {children}
                </main>
            </div>
        </div>
    );
}
