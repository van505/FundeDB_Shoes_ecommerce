import { Head, useForm, usePage } from '@inertiajs/react';
import { useState } from 'react';
import ShopLayout from '@/Layouts/ShopLayout';
import StarRating from '@/Components/StarRating';

export default function ShopShow({ product }) {
    const { auth } = usePage().props;
    const [activeImage, setActiveImage] = useState(0);
    const [selectedSize, setSelectedSize]   = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);

    // Build available sizes/colors from variants
    const sizes  = [...new Map(product.variants.map(v => [v.size_id,   v.size])).values()];
    const colors = [...new Map(product.variants.map(v => [v.color_id,  v.color])).values()];

    // Find variant for selected combination
    const selectedVariant = product.variants.find(
        v => v.size_id === selectedSize && v.color_id === selectedColor
    );
    const inStock = selectedVariant?.inventory?.stock_qty > 0;

    const { data, setData, post, processing } = useForm({
        variant_id: selectedVariant?.id ?? '',
        quantity:   1,
    });

    const addToCart = (e) => {
        e.preventDefault();
        if (!selectedVariant) return;
        setData('variant_id', selectedVariant.id);
        post(route('cart.store'));
    };

    const fmt = (n) => `₱${parseFloat(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

    return (
        <ShopLayout>
            <Head title={`${product.name} – RareFinds`} />

            <div className="rf-container rf-product-detail">
                {/* ── Image Gallery ── */}
                <div className="rf-product-gallery">
                    <div className="rf-product-gallery__main">
                        <img
                            src={product.images[activeImage]?.image_url ?? `https://placehold.co/600x600/1A1A2E/8B8B9E?text=${encodeURIComponent(product.name)}`}
                            alt={product.name}
                            className="rf-product-gallery__img"
                        />
                    </div>
                    {product.images.length > 1 && (
                        <div className="rf-product-gallery__thumbs">
                            {product.images.map((img, i) => (
                                <button
                                    key={img.id}
                                    onClick={() => setActiveImage(i)}
                                    className={`rf-product-gallery__thumb ${i === activeImage ? 'rf-product-gallery__thumb--active' : ''}`}
                                >
                                    <img src={img.image_url} alt={`View ${i + 1}`} />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* ── Product Info ── */}
                <div className="rf-product-info">
                    <p className="rf-product-info__brand">{product.brand?.name}</p>
                    <h1 className="rf-product-info__name">{product.name}</h1>

                    {selectedVariant ? (
                        <p className="rf-product-info__price">{fmt(selectedVariant.price)}</p>
                    ) : (
                        <p className="rf-product-info__price-range">
                            From {fmt(Math.min(...product.variants.map(v => v.price)))}
                        </p>
                    )}

                    <p className="rf-product-info__desc">{product.description}</p>

                    {/* Color Picker */}
                    <div className="rf-variant-picker">
                        <p className="rf-variant-picker__label">
                            Color {selectedColor && <span className="rf-variant-picker__selected">— {colors.find(c => c.id === selectedColor)?.name}</span>}
                        </p>
                        <div className="rf-color-swatches">
                            {colors.map(color => (
                                <button
                                    key={color.id}
                                    onClick={() => setSelectedColor(color.id)}
                                    className={`rf-color-swatch ${selectedColor === color.id ? 'rf-color-swatch--active' : ''}`}
                                    style={{ backgroundColor: color.hex_code }}
                                    title={color.name}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Size Picker */}
                    <div className="rf-variant-picker">
                        <p className="rf-variant-picker__label">Size</p>
                        <div className="rf-size-grid">
                            {sizes.map(size => {
                                const avail = product.variants.some(
                                    v => v.size_id === size.id &&
                                         (selectedColor ? v.color_id === selectedColor : true) &&
                                         v.inventory?.stock_qty > 0
                                );
                                return (
                                    <button
                                        key={size.id}
                                        onClick={() => setSelectedSize(size.id)}
                                        disabled={!avail}
                                        className={`rf-size-btn ${selectedSize === size.id ? 'rf-size-btn--active' : ''} ${!avail ? 'rf-size-btn--disabled' : ''}`}
                                    >
                                        {size.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Stock indicator */}
                    {selectedVariant && (
                        <p className={`rf-stock-status ${inStock ? 'rf-stock-status--in' : 'rf-stock-status--out'}`}>
                            {inStock
                                ? `✓ In Stock (${selectedVariant.inventory.stock_qty} units)`
                                : '✗ Out of Stock'}
                        </p>
                    )}

                    {/* Add to Cart */}
                    <form onSubmit={addToCart} className="rf-product-atc">
                        <div className="rf-product-atc__qty">
                            <label>Qty</label>
                            <select
                                value={data.quantity}
                                onChange={e => setData('quantity', parseInt(e.target.value))}
                                className="rf-input"
                            >
                                {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </div>
                        <button
                            type="submit"
                            disabled={!selectedVariant || !inStock || processing || !auth?.user}
                            className="rf-btn rf-btn-primary rf-btn--lg rf-product-atc__btn"
                        >
                            {!auth?.user
                                ? 'Login to Add to Cart'
                                : !selectedVariant
                                ? 'Select Size & Color'
                                : processing ? 'Adding...' : 'Add to Cart'}
                        </button>
                    </form>

                    {/* Category */}
                    <p className="rf-product-info__category">
                        Category: <span>{product.category?.parent?.name} › {product.category?.name}</span>
                    </p>
                </div>
            </div>

            {/* ── Reviews ── */}
            <div className="rf-container rf-reviews-section">
                <h2 className="rf-section-title">Customer Reviews</h2>
                {product.approved_reviews?.length > 0 ? (
                    <div className="rf-reviews-list">
                        {product.approved_reviews.map(review => (
                            <div key={review.id} className="rf-review-card">
                                <div className="rf-review-card__header">
                                    <StarRating rating={review.rating} />
                                    <span className="rf-review-card__author">
                                        {review.user?.first_name} {review.user?.last_name?.[0]}.
                                    </span>
                                </div>
                                <p className="rf-review-card__text">{review.review_text}</p>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="rf-text-muted">No reviews yet. Be the first!</p>
                )}
            </div>
        </ShopLayout>
    );
}
