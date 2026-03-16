import { Head, Link, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Badge from '@/Components/Badge';

export default function AdminProductsIndex({ products }) {
    const deactivate = (id) => {
        if (confirm('Deactivate this product?')) {
            router.delete(route('admin.products.destroy', id));
        }
    };

    return (
        <AdminLayout title="Products">
            <Head title="Products – Admin" />

            <div className="rf-admin-toolbar">
                <h2 className="rf-admin-toolbar__count">
                    {products.total} total product{products.total !== 1 ? 's' : ''}
                </h2>
                <Link href={route('admin.products.create')} className="rf-btn rf-btn-primary">
                    + New Product
                </Link>
            </div>

            <div className="rf-card">
                <table className="rf-table">
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Product</th>
                            <th>Brand</th>
                            <th>Category</th>
                            <th>Variants</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.data.map(product => (
                            <tr key={product.id}>
                                <td className="rf-table__id">{product.id}</td>
                                <td>
                                    <div className="rf-table__product-cell">
                                        <img
                                            src={product.primary_image?.image_url ?? `https://placehold.co/48x48/1A1A2E/8B8B9E?text=IMG`}
                                            alt={product.name}
                                            className="rf-table__thumb"
                                        />
                                        <span>{product.name}</span>
                                    </div>
                                </td>
                                <td>{product.brand?.name}</td>
                                <td>{product.category?.name}</td>
                                <td>{product.variants_count}</td>
                                <td>
                                    <Badge variant={product.active ? 'success' : 'danger'}>
                                        {product.active ? 'Active' : 'Inactive'}
                                    </Badge>
                                </td>
                                <td className="rf-table__actions">
                                    <Link href={route('admin.products.show', product.id)} className="rf-table__action">View</Link>
                                    <Link href={route('admin.products.edit', product.id)} className="rf-table__action">Edit</Link>
                                    <button onClick={() => deactivate(product.id)} className="rf-table__action rf-table__action--danger">Deactivate</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                {/* Pagination */}
                {products.last_page > 1 && (
                    <div className="rf-pagination rf-pagination--mt">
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
        </AdminLayout>
    );
}
