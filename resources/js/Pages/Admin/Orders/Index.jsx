import { Head, Link, useForm } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Badge from '@/Components/Badge';

const statusVariant = {
    Pending: 'pending', Paid: 'paid', Delivered: 'delivered',
    Cancelled: 'cancelled', Shipped: 'shipped', Processing: 'info',
};

export default function AdminOrdersIndex({ orders, statusCounts }) {
    return (
        <AdminLayout title="Orders">
            <Head title="Orders – Admin" />

            {/* Status filter pills */}
            <div className="rf-order-status-pills">
                {Object.entries(statusCounts).map(([status, count]) => (
                    <span key={status} className={`rf-status-pill rf-status-pill--${statusVariant[status] ?? 'default'}`}>
                        {status}: <strong>{count}</strong>
                    </span>
                ))}
            </div>

            <div className="rf-card">
                <table className="rf-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Customer</th>
                            <th>Grand Total</th>
                            <th>Status</th>
                            <th>Placed</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders.data.map(order => (
                            <tr key={order.id}>
                                <td className="rf-table__id">#{order.id}</td>
                                <td>{order.user?.first_name} {order.user?.last_name}</td>
                                <td>₱{parseFloat(order.grand_total || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}</td>
                                <td>
                                    <Badge variant={statusVariant[order.status] ?? 'default'}>
                                        {order.status}
                                    </Badge>
                                </td>
                                <td className="rf-text-muted">
                                    {order.created_at ? new Date(order.created_at).toLocaleDateString() : '–'}
                                </td>
                                <td>
                                    <Link href={route('admin.orders.show', order.id)} className="rf-table__action">
                                        View →
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {orders.last_page > 1 && (
                    <div className="rf-pagination rf-pagination--mt">
                        {orders.links.map((link, i) => (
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
        </AdminLayout>
    );
}
