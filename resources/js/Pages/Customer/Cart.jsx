import { Head, Link, useForm } from '@inertiajs/react';
import ShopLayout from '@/Layouts/ShopLayout';
import Badge from '@/Components/Badge';

export default function Cart({ cart }) {
    const items = cart?.items ?? [];
    const subtotal = items.reduce((sum, i) => sum + i.unit_price * i.quantity, 0);
    const fmt = (n) => `₱${parseFloat(n).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

    return (
        <ShopLayout>
            <Head title="Your Cart – RareFinds" />

            <div className="rf-container rf-cart-page">
                <h1 className="rf-page-title">Shopping Cart</h1>

                {items.length === 0 ? (
                    <div className="rf-empty-state">
                        <p className="rf-empty-state__icon">🛒</p>
                        <h3>Your cart is empty</h3>
                        <p className="rf-text-muted">Discover our collection and add your favorites.</p>
                        <Link href={route('shop.index')} className="rf-btn rf-btn-primary mt-4">
                            Browse Products
                        </Link>
                    </div>
                ) : (
                    <div className="rf-cart-layout">
                        <div className="rf-cart-items">
                            {items.map(item => (
                                <CartItemRow key={item.id} item={item} fmt={fmt} />
                            ))}
                        </div>

                        <div className="rf-cart-summary">
                            <h2 className="rf-cart-summary__title">Order Summary</h2>
                            <div className="rf-cart-summary__row">
                                <span>Subtotal</span>
                                <span>{fmt(subtotal)}</span>
                            </div>
                            <div className="rf-cart-summary__row">
                                <span>Shipping</span>
                                <span className="rf-text-muted">Calculated at checkout</span>
                            </div>
                            <div className="rf-cart-summary__total">
                                <span>Total</span>
                                <span>{fmt(subtotal)}</span>
                            </div>
                            <button className="rf-btn rf-btn-primary w-full mt-4">
                                Proceed to Checkout
                            </button>
                            <Link href={route('shop.index')} className="rf-cart-summary__continue">
                                ← Continue Shopping
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </ShopLayout>
    );
}

function CartItemRow({ item, fmt }) {
    const { patch, delete: destroy } = useForm();

    const updateQty = (qty) => {
        if (qty < 1) return;
        patch(route('cart.update', item.id), { data: { quantity: qty } });
    };

    const remove = () => destroy(route('cart.destroy', item.id));

    const product = item.variant?.product;
    const img = product?.primary_image?.image_url
        ?? `https://placehold.co/100x100/1A1A2E/8B8B9E?text=${encodeURIComponent(product?.name ?? '')}`;

    return (
        <div className="rf-cart-item">
            <img src={img} alt={product?.name} className="rf-cart-item__img" />
            <div className="rf-cart-item__info">
                <p className="rf-cart-item__brand">{product?.brand?.name}</p>
                <h3 className="rf-cart-item__name">{product?.name}</h3>
                <div className="rf-cart-item__meta">
                    <Badge variant="default">{item.variant?.size?.label}</Badge>
                    <span
                        className="rf-color-dot"
                        style={{ backgroundColor: item.variant?.color?.hex_code }}
                        title={item.variant?.color?.name}
                    />
                    <span className="rf-text-muted">{item.variant?.color?.name}</span>
                </div>
            </div>
            <div className="rf-cart-item__qty">
                <button onClick={() => updateQty(item.quantity - 1)} className="rf-qty-btn">−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQty(item.quantity + 1)} className="rf-qty-btn">+</button>
            </div>
            <div className="rf-cart-item__price">
                {fmt(item.unit_price * item.quantity)}
            </div>
            <button onClick={remove} className="rf-cart-item__remove" title="Remove">✕</button>
        </div>
    );
}
