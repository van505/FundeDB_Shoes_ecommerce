import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Badge from '@/Components/Badge';

function StatCard({ label, value, icon, accent }) {
    return (
        <div className={`rf-admin-stat-card ${accent ? `rf-admin-stat-card--${accent}` : ''}`}>
            <div className="rf-admin-stat-card__icon">{icon}</div>
            <div>
                <p className="rf-admin-stat-card__value">{value}</p>
                <p className="rf-admin-stat-card__label">{label}</p>
            </div>
        </div>
    );
}

const statusVariant = {
    Pending: 'pending', Paid: 'paid', Delivered: 'delivered',
    Cancelled: 'cancelled', Shipped: 'shipped', Processing: 'info',
};

export default function AdminDashboard({ stats, recentOrders, topProducts }) {
    const fmt = (n) => `₱${parseFloat(n || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}`;

    return (
        <AdminLayout title="Dashboard">
            <Head title="Admin Dashboard – RareFinds" />

            {/* Stat Cards */}
            <div className="rf-admin-stats-grid">
                <StatCard label="Total Revenue"   value={fmt(stats.revenue)}        icon="💰" accent="gold" />
                <StatCard label="Total Orders"    value={stats.total_orders}         icon="📋" />
                <StatCard label="Pending Orders"  value={stats.pending_orders}       icon="⏳" accent="warning" />
                <StatCard label="Active Products" value={stats.total_products}       icon="👟" />
                <StatCard label="Registered Users" value={stats.total_users}         icon="👥" />
                <StatCard label="Low Stock Alerts" value={stats.low_stock}           icon="⚠️" accent="danger" />
            </div>

            <div className="rf-admin-dashboard-grid">
                {/* Recent Orders */}
                <div className="rf-card">
                    <div className="rf-card__header">
                        <h2 className="rf-card__title">Recent Orders</h2>
                        <Link href={route('admin.orders.index')} className="rf-card__link">View all →</Link>
                    </div>
                    <div className="rf-orders-table-wrap">
                        <table className="rf-table">
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Customer</th>
                                    <th>Total</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentOrders.map(order => (
                                    <tr key={order.id}>
                                        <td className="rf-table__id">#{order.id}</td>
                                        <td>{order.user?.first_name} {order.user?.last_name}</td>
                                        <td>{fmt(order.grand_total)}</td>
                                        <td>
                                            <Badge variant={statusVariant[order.status] ?? 'default'}>
                                                {order.status}
                                            </Badge>
                                        </td>
                                        <td>
                                            <Link href={route('admin.orders.show', order.id)} className="rf-table__action">
                                                View
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Top Products */}
                <div className="rf-card">
                    <div className="rf-card__header">
                        <h2 className="rf-card__title">Top Products</h2>
                        <Link href={route('admin.products.index')} className="rf-card__link">Manage →</Link>
                    </div>
                    <div className="rf-top-products">
                        {topProducts.map((p, i) => (
                            <div key={p.id} className="rf-top-product-row">
                                <span className="rf-top-product-row__rank">#{i + 1}</span>
                                <div className="rf-top-product-row__info">
                                    <p className="rf-top-product-row__name">{p.name}</p>
                                    <p className="rf-top-product-row__brand">{p.brand?.name}</p>
                                </div>
                                <span className="rf-top-product-row__count">{p.variants_count} variants</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
