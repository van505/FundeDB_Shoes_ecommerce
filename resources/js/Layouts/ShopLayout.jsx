import { Link, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function ShopLayout({ children }) {
    const { auth } = usePage().props;
    const user = auth?.user;
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <div className="rf-shop-layout">
            {/* ── Navbar ── */}
            <header className="rf-navbar">
                <div className="rf-navbar__inner rf-container">
                    <Link href={route('home')} className="rf-navbar__brand">
                        <span className="rf-navbar__logo-icon">◆</span>
                        <span className="rf-navbar__logo-text">RareFinds</span>
                    </Link>

                    <nav className="rf-navbar__links">
                        <Link href={route('home')} className="rf-navbar__link">Home</Link>
                        <Link href={route('shop.index')} className="rf-navbar__link">Shop</Link>
                    </nav>

                    <div className="rf-navbar__actions">
                        {user ? (
                            <>
                                <Link href={route('wishlist.index')} className="rf-navbar__icon-btn" title="Wishlist">
                                    ♡
                                </Link>
                                <Link href={route('cart.index')} className="rf-navbar__icon-btn" title="Cart">
                                    🛒
                                </Link>
                                <Link href={route('dashboard')} className="rf-btn-sm rf-btn-primary">
                                    Dashboard
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link href={route('login')} className="rf-navbar__link">Login</Link>
                                <Link href={route('register')} className="rf-btn-sm rf-btn-primary">
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>

                    <button
                        className="rf-navbar__mobile-toggle"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        <span /><span /><span />
                    </button>
                </div>

                {mobileOpen && (
                    <div className="rf-navbar__mobile-menu">
                        <Link href={route('home')} onClick={() => setMobileOpen(false)}>Home</Link>
                        <Link href={route('shop.index')} onClick={() => setMobileOpen(false)}>Shop</Link>
                        {user ? (
                            <Link href={route('dashboard')} onClick={() => setMobileOpen(false)}>Dashboard</Link>
                        ) : (
                            <>
                                <Link href={route('login')} onClick={() => setMobileOpen(false)}>Login</Link>
                                <Link href={route('register')} onClick={() => setMobileOpen(false)}>Sign Up</Link>
                            </>
                        )}
                    </div>
                )}
            </header>

            {/* ── Main Content ── */}
            <main className="rf-shop-main">
                {children}
            </main>

            {/* ── Footer ── */}
            <footer className="rf-footer">
                <div className="rf-container rf-footer__inner">
                    <div className="rf-footer__brand">
                        <span className="rf-navbar__logo-icon">◆</span>
                        <span className="rf-navbar__logo-text">RareFinds</span>
                        <p className="rf-footer__tagline">Your premium sneaker destination.</p>
                    </div>
                    <div className="rf-footer__links">
                        <Link href={route('shop.index')}>Shop All</Link>
                        <Link href={route('login')}>Login</Link>
                        <Link href={route('register')}>Register</Link>
                    </div>
                    <div className="rf-footer__copy">
                        <p>© {new Date().getFullYear()} RareFinds. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
