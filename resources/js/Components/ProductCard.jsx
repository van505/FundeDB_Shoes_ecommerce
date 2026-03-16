import { Link } from '@inertiajs/react';

export default function ProductCard({ product }) {
    const primaryImage = product.primary_image ?? product.primaryImage;
    const lowestPrice = product.variants
        ? Math.min(...product.variants.map(v => parseFloat(v.price)))
        : null;

    return (
        <div className="rf-product-card">
            <Link href={route('shop.show', product.id)} className="rf-product-card__image-wrap">
                <img
                    src={primaryImage?.image_url ?? `https://placehold.co/400x400/1A1A2E/8B8B9E?text=${encodeURIComponent(product.name)}`}
                    alt={product.name}
                    className="rf-product-card__image"
                />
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
                    <span className="rf-product-card__price">
                        {lowestPrice
                            ? `₱${lowestPrice.toLocaleString('en-PH', { minimumFractionDigits: 2 })}`
                            : '–'
                        }
                    </span>
                    <Link
                        href={route('shop.show', product.id)}
                        className="rf-btn-sm rf-btn-primary"
                    >
                        Shop Now
                    </Link>
                </div>
            </div>
        </div>
    );
}
