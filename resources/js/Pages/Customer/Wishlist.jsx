import { Head, Link, useForm } from '@inertiajs/react';
import ShopLayout from '@/Layouts/ShopLayout';

export default function Wishlist({ wishlist }) {
    const items = wishlist?.items ?? [];
    const { delete: destroy } = useForm();

    const remove = (itemId) => destroy(route('wishlist.destroy', itemId));

    return (
        <ShopLayout>
            <Head title="My Wishlist – RareFinds" />

            <div className="rf-container rf-wishlist-page">
                <h1 className="rf-page-title">My Wishlist</h1>

                {items.length === 0 ? (
                    <div className="rf-empty-state">
                        <p className="rf-empty-state__icon">♡</p>
                        <h3>Your wishlist is empty</h3>
                        <p className="rf-text-muted">Save products you love to find them easily later.</p>
                        <Link href={route('shop.index')} className="rf-btn rf-btn-primary mt-4">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="rf-product-grid">
                        {items.map(item => {
                            const product = item.product;
                            const img = product?.primary_image?.image_url
                                ?? `https://placehold.co/400x400/1A1A2E/8B8B9E?text=${encodeURIComponent(product?.name ?? '')}`;
                            return (
                                <div key={item.id} className="rf-product-card">
                                    <Link href={route('shop.show', product.id)} className="rf-product-card__image-wrap">
                                        <img src={img} alt={product.name} className="rf-product-card__image" />
                                        <div className="rf-product-card__overlay">
                                            <span className="rf-product-card__view-btn">View Product →</span>
                                        </div>
                                    </Link>
                                    <div className="rf-product-card__body">
                                        <p className="rf-product-card__brand">{product.brand?.name}</p>
                                        <h3 className="rf-product-card__name">
                                            <Link href={route('shop.show', product.id)}>{product.name}</Link>
                                        </h3>
                                        <div className="rf-product-card__footer">
                                            <Link href={route('shop.show', product.id)} className="rf-btn-sm rf-btn-primary">
                                                Shop Now
                                            </Link>
                                            <button
                                                onClick={() => remove(item.id)}
                                                className="rf-btn-sm rf-btn-outline"
                                                title="Remove from wishlist"
                                            >
                                                Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </ShopLayout>
    );
}
