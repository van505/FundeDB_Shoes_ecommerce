import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import ProductCard from '@/Components/ProductCard';

export default function ShopIndex({ products, brands, categories, filters }) {
    const [form, setForm] = useState({
        search:    filters.search    ?? '',
        brand:     filters.brand     ?? '',
        category:  filters.category  ?? '',
        min_price: filters.min_price ?? '',
        max_price: filters.max_price ?? '',
    });

    const apply = () => router.get(route('shop.index'), form, { preserveState: true });
    const clear  = () => {
        const reset = { search: '', brand: '', category: '', min_price: '', max_price: '' };
        setForm(reset);
        router.get(route('shop.index'), reset);
    };

    const roots = categories.filter(c => !c.parent_category_id);

    return (
        <ShopLayout>
            <Head title="Shop – All Sneakers" />

            <div className="rf-shop-page">
                {/* ── Sidebar Filters ── */}
                <aside className="rf-shop-filters">
                    <div className="rf-shop-filters__header">
                        <h2>Filters</h2>
                        <button onClick={clear} className="rf-shop-filters__clear">Clear all</button>
                    </div>

                    <div className="rf-filter-group">
                        <label className="rf-filter-label">Search</label>
                        <input
                            type="text"
                            className="rf-input"
                            placeholder="Search products..."
                            value={form.search}
                            onChange={e => setForm({ ...form, search: e.target.value })}
                            onKeyDown={e => e.key === 'Enter' && apply()}
                        />
                    </div>

                    <div className="rf-filter-group">
                        <label className="rf-filter-label">Brand</label>
                        {brands.map(b => (
                            <label key={b.id} className="rf-filter-option">
                                <input
                                    type="radio"
                                    name="brand"
                                    value={b.name}
                                    checked={form.brand === b.name}
                                    onChange={() => setForm({ ...form, brand: b.name })}
                                />
                                <span>{b.name}</span>
                            </label>
                        ))}
                    </div>

                    <div className="rf-filter-group">
                        <label className="rf-filter-label">Category</label>
                        {roots.map(root => (
                            <div key={root.id}>
                                <span className="rf-filter-category-root">{root.name}</span>
                                {categories
                                    .filter(c => c.parent_category_id === root.id)
                                    .map(sub => (
                                        <label key={sub.id} className="rf-filter-option rf-filter-option--sub">
                                            <input
                                                type="radio"
                                                name="category"
                                                value={sub.id}
                                                checked={String(form.category) === String(sub.id)}
                                                onChange={() => setForm({ ...form, category: sub.id })}
                                            />
                                            <span>{sub.name}</span>
                                        </label>
                                    ))}
                            </div>
                        ))}
                    </div>

                    <div className="rf-filter-group">
                        <label className="rf-filter-label">Price Range (₱)</label>
                        <div className="rf-filter-price-row">
                            <input
                                type="number"
                                className="rf-input rf-input--sm"
                                placeholder="Min"
                                value={form.min_price}
                                onChange={e => setForm({ ...form, min_price: e.target.value })}
                            />
                            <span>–</span>
                            <input
                                type="number"
                                className="rf-input rf-input--sm"
                                placeholder="Max"
                                value={form.max_price}
                                onChange={e => setForm({ ...form, max_price: e.target.value })}
                            />
                        </div>
                    </div>

                    <button onClick={apply} className="rf-btn rf-btn-primary w-full mt-4">
                        Apply Filters
                    </button>
                </aside>

                {/* ── Product Grid ── */}
                <div className="rf-shop-grid-area">
                    <div className="rf-shop-grid-header">
                        <p className="rf-shop-grid-count">
                            {products.total} product{products.total !== 1 ? 's' : ''} found
                        </p>
                    </div>

                    {products.data.length === 0 ? (
                        <div className="rf-empty-state">
                            <p className="rf-empty-state__icon">👟</p>
                            <h3>No products found</h3>
                            <p>Try adjusting your filters.</p>
                            <button onClick={clear} className="rf-btn rf-btn-primary mt-4">Clear Filters</button>
                        </div>
                    ) : (
                        <div className="rf-product-grid">
                            {products.data.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}

                    {/* Pagination */}
                    {products.last_page > 1 && (
                        <div className="rf-pagination">
                            {products.links.map((link, i) => (
                                <Link
                                    key={i}
                                    href={link.url ?? '#'}
                                    className={`rf-pagination__btn ${link.active ? 'rf-pagination__btn--active' : ''} ${!link.url ? 'rf-pagination__btn--disabled' : ''}`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
