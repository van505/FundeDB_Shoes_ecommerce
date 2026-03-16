import { Head, Link, useForm } from '@inertiajs/react';
import ShopLayout from '@/Layouts/ShopLayout';
import Badge from '@/Components/Badge';

export default function CustomerDashboard({ recentOrders, orderStats }) {
    const statusVariant = {
        Pending: 'pending', Paid: 'paid', Delivered: 'delivered',
        Cancelled: 'cancelled', Shipped: 'shipped', Processing: 'info',
    };

    return (
        <ShopLayout>
            <Head title="My Dashboard – RareFinds" />

            <div className="rf-container rf-customer-dashboard">
                <h1 className="rf-page-title">My Account</h1>

                {/* Stats */}
                <div className="rf-stat-cards">
                    <div className="rf-stat-card">
                        <p className="rf-stat-card__value">{orderStats.total}</p>
                        <p className="rf-stat-card__label">Total Orders</p>
                    </div>
                    <div className="rf-stat-card">
                        <p className="rf-stat-card__value rf-text-warning">{orderStats.pending}</p>
                        <p className="rf-stat-card__label">Pending</p>
                    </div>
                    <div className="rf-stat-card">
                        <p className="rf-stat-card__value rf-text-success">{orderStats.delivered}</p>
                        <p className="rf-stat-card__label">Delivered</p>
                    </div>
                </div>

                {/* Quick links */}
                <div className="rf-dashboard-links">
                    <Link href={route('shop.index')} className="rf-dashboard-link-card">
                        <span className="rf-dashboard-link-card__icon">👟</span>
                        <span>Browse Shop</span>
                    </Link>
                    <Link href={route('cart.index')} className="rf-dashboard-link-card">
                        <span className="rf-dashboard-link-card__icon">🛒</span>
                        <span>View Cart</span>
                    </Link>
                    <Link href={route('wishlist.index')} className="rf-dashboard-link-card">
                        <span className="rf-dashboard-link-card__icon">♡</span>
                        <span>Wishlist</span>
                    </Link>
                    <Link href={route('profile.edit')} className="rf-dashboard-link-card">
                        <span className="rf-dashboard-link-card__icon">⚙</span>
                        <span>Settings</span>
                    </Link>
                </div>

                {/* Recent Orders */}
                <div className="rf-dashboard-section">
                    <h2 className="rf-dashboard-section-title">Recent Orders</h2>
                    {recentOrders.length === 0 ? (
                        <div className="rf-empty-state">
                            <p className="rf-text-muted">No orders yet.</p>
                            <Link href={route('shop.index')} className="rf-btn rf-btn-primary mt-3">
                                Start Shopping
                            </Link>
                        </div>
                    ) : (
                        <div className="rf-orders-table-wrap">
                            <table className="rf-table">
                                <thead>
                                    <tr>
                                        <th>Order #</th>
                                        <th>Items</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentOrders.map(order => (
                                        <tr key={order.id}>
                                            <td className="rf-table__id">#{order.id}</td>
                                            <td>{order.items?.length ?? 0} item(s)</td>
                                            <td>₱{parseFloat(order.grand_total || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
                                            <td>
                                                <Badge variant={statusVariant[order.status] ?? 'default'}>
                                                    {order.status}
                                                </Badge>
                                            </td>
                                            <td className="rf-text-muted">
                                                {order.placed_at ? new Date(order.placed_at).toLocaleDateString() : '–'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </ShopLayout>
    );
}
