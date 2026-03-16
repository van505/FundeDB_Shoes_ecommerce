import { Head, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Badge from '@/Components/Badge';

const statusVariant = {
    Pending: 'pending', Paid: 'paid', Delivered: 'delivered',
    Cancelled: 'cancelled', Shipped: 'shipped', Processing: 'info',
};

const ALL_STATUSES = ['Pending', 'Paid', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrderShow({ order }) {
    const { data, setData, patch, processing } = useForm({
        status:        order.status,
        cancel_reason: order.cancel_reason ?? '',
    });

    const updateStatus = (e) => {
        e.preventDefault();
        patch(route('admin.orders.update', order.id));
    };

    const fmt = (n) => `₱${parseFloat(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

    return (
        <AdminLayout title={`Order #${order.id}`}>
            <Head title={`Order #${order.id} – Admin`} />

            <div className="rf-admin-order-layout">
                {/* Left – items + summary */}
                <div>
                    <div className="rf-card">
                        <div className="rf-card__header">
                            <h2 className="rf-card__title">Order Items</h2>
                            <Badge variant={statusVariant[order.status] ?? 'default'}>{order.status}</Badge>
                        </div>
                        <table className="rf-table">
                            <thead>
                                <tr>
                                    <th>Product</th>
                                    <th>Size</th>
                                    <th>Color</th>
                                    <th>Qty</th>
                                    <th>Unit Price</th>
                                    <th>Line Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.items.map(item => (
                                    <tr key={item.id}>
                                        <td>{item.product_name_snapshot}</td>
                                        <td>{item.size_label_snapshot}</td>
                                        <td>{item.color_name_snapshot}</td>
                                        <td>{item.quantity}</td>
                                        <td>{fmt(item.unit_price)}</td>
                                        <td>{fmt(item.line_total)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        <div className="rf-order-totals">
                            <div className="rf-order-totals__row"><span>Subtotal</span><span>{fmt(order.subtotal)}</span></div>
                            <div className="rf-order-totals__row"><span>Discount</span><span>−{fmt(order.discount_total)}</span></div>
                            <div className="rf-order-totals__row"><span>Shipping</span><span>{fmt(order.shipping_total)}</span></div>
                            <div className="rf-order-totals__row"><span>Tax</span><span>{fmt(order.tax_total)}</span></div>
                            <div className="rf-order-totals__row rf-order-totals__row--total">
                                <span>Grand Total</span><span>{fmt(order.grand_total)}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right – customer + status control */}
                <div className="rf-admin-order-sidebar">
                    <div className="rf-card">
                        <h2 className="rf-card__title">Customer</h2>
                        <p><strong>{order.user?.first_name} {order.user?.last_name}</strong></p>
                        <p className="rf-text-muted">{order.user?.email}</p>
                    </div>

                    {order.shipping_address && (
                        <div className="rf-card">
                            <h2 className="rf-card__title">Shipping Address</h2>
                            <p>{order.shipping_address.line1}</p>
                            {order.shipping_address.line2 && <p>{order.shipping_address.line2}</p>}
                            <p>{order.shipping_address.city}, {order.shipping_address.state} {order.shipping_address.postal_code}</p>
                        </div>
                    )}

                    <div className="rf-card">
                        <h2 className="rf-card__title">Update Status</h2>
                        <form onSubmit={updateStatus} className="rf-order-status-form">
                            <select
                                value={data.status}
                                onChange={e => setData('status', e.target.value)}
                                className="rf-input"
                            >
                                {ALL_STATUSES.map(s => (
                                    <option key={s} value={s}>{s}</option>
                                ))}
                            </select>
                            {data.status === 'Cancelled' && (
                                <textarea
                                    className="rf-input"
                                    placeholder="Cancellation reason..."
                                    value={data.cancel_reason}
                                    onChange={e => setData('cancel_reason', e.target.value)}
                                    rows={3}
                                />
                            )}
                            <button type="submit" disabled={processing} className="rf-btn rf-btn-primary w-full">
                                {processing ? 'Saving...' : 'Update Status'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
