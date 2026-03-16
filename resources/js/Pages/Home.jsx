import { Head, Link } from '@inertiajs/react';
import ShopLayout from '@/Layouts/ShopLayout';
import ProductCard from '@/Components/ProductCard';

export default function Home({ featured, brands, categories }) {
    return (
        <ShopLayout>
            <Head title="Home – Premium Sneaker Destination" />

            {/* ── Hero ── */}
            <section className="rf-hero">
                <div className="rf-hero__bg-grid" />
                <div className="rf-container rf-hero__content">
                    <span className="rf-hero__eyebrow">The RareFinds Collection</span>
                    <h1 className="rf-hero__title">
                        Find The Pair<br />
                        <span className="rf-gradient-text">That Defines You.</span>
                    </h1>
                    <p className="rf-hero__sub">
                        Premium sneakers from Nike, Adidas, New Balance & more —
                        all sizes and colorways, shipped to your door.
                    </p>
                    <div className="rf-hero__actions">
                        <Link href={route('shop.index')} className="rf-btn rf-btn-primary rf-btn--lg">
                            Shop the Collection
                        </Link>
                        <Link href={route('register')} className="rf-btn rf-btn-outline rf-btn--lg">
                            Create Account
                        </Link>
                    </div>
                </div>

                <div className="rf-hero__scroll-hint">↓</div>
            </section>

            {/* ── Brands Strip ── */}
            <section className="rf-brands-strip">
                <div className="rf-container">
                    <p className="rf-brands-strip__label">Official Partner Brands</p>
                    <div className="rf-brands-strip__logos">
                        {brands.map((brand) => (
                            <Link
                                key={brand.id}
                                href={`/shop?brand=${brand.name}`}
                                className="rf-brands-strip__pill"
                            >
                                {brand.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Categories ── */}
            <section className="rf-categories-section">
                <div className="rf-container">
                    <div className="rf-section-header">
                        <h2 className="rf-section-title">Shop by Category</h2>
                        <Link href={route('shop.index')} className="rf-section-link">View All →</Link>
                    </div>
                    <div className="rf-categories-grid">
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                href={`/shop?category=${cat.id}`}
                                className="rf-category-card"
                            >
                                <span className="rf-category-card__name">{cat.name}</span>
                                {cat.children?.length > 0 && (
                                    <span className="rf-category-card__sub">
                                        {cat.children.map(c => c.name).join(' · ')}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Featured Products ── */}
            <section className="rf-featured-section">
                <div className="rf-container">
                    <div className="rf-section-header">
                        <h2 className="rf-section-title">Featured Picks</h2>
                        <Link href={route('shop.index')} className="rf-section-link">See All →</Link>
                    </div>
                    <div className="rf-product-grid">
                        {featured.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="rf-cta-banner">
                <div className="rf-container rf-cta-banner__inner">
                    <div>
                        <h2 className="rf-cta-banner__title">Join the RareFinds Club</h2>
                        <p className="rf-cta-banner__sub">
                            Create a free account and get exclusive access to new drops, size alerts, and member-only discounts.
                        </p>
                    </div>
                    <Link href={route('register')} className="rf-btn rf-btn-gold rf-btn--lg">
                        Get Started Free →
                    </Link>
                </div>
            </section>
        </ShopLayout>
    );
}
