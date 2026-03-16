import { Head, Link, useForm, router } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import Badge from '@/Components/Badge';

export default function AdminInventory({ inventory }) {
    return (
        <AdminLayout title="Inventory">
            <Head title="Inventory – Admin" />

            <div className="rf-admin-toolbar">
                <h2 className="rf-admin-toolbar__count">
                    {inventory.total} variant records
                </h2>
            </div>

            <div className="rf-card">
                <table className="rf-table">
                    <thead>
                        <tr>
                            <th>SKU</th>
                            <th>Product</th>
                            <th>Brand</th>
                            <th>Size</th>
                            <th>Color</th>
                            <th>Stock</th>
                            <th>Adjust</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inventory.data.map(inv => (
                            <InventoryRow key={inv.id} inv={inv} />
                        ))}
                    </tbody>
                </table>

                {inventory.last_page > 1 && (
                    <div className="rf-pagination rf-pagination--mt">
                        {inventory.links.map((link, i) => (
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

function InventoryRow({ inv }) {
    const { data, setData, post, processing, reset } = useForm({
        qty_change:    '',
        movement_type: 'IN',
        reason:        '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('admin.inventory.adjust', inv.variant_id), {
            onSuccess: () => reset(),
        });
    };

    const stockLevel = inv.stock_qty <= 5 ? 'danger' : inv.stock_qty <= 20 ? 'warning' : 'success';

    return (
        <tr>
            <td className="rf-table__code">{inv.variant?.sku}</td>
            <td>{inv.variant?.product?.name}</td>
            <td>{inv.variant?.product?.brand?.name}</td>
            <td>{inv.variant?.size?.label}</td>
            <td>
                <div className="rf-table__color-cell">
                    <span className="rf-color-dot" style={{ backgroundColor: inv.variant?.color?.hex_code }} />
                    {inv.variant?.color?.name}
                </div>
            </td>
            <td>
                <Badge variant={stockLevel}>{inv.stock_qty}</Badge>
            </td>
            <td>
                <form onSubmit={submit} className="rf-inventory-adjust-form">
                    <input
                        type="number"
                        placeholder="±qty"
                        value={data.qty_change}
                        onChange={e => setData('qty_change', e.target.value)}
                        className="rf-input rf-input--xs"
                        required
                    />
                    <select
                        value={data.movement_type}
                        onChange={e => setData('movement_type', e.target.value)}
                        className="rf-input rf-input--xs"
                    >
                        <option value="IN">IN</option>
                        <option value="OUT">OUT</option>
                        <option value="ADJUST">ADJUST</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Reason"
                        value={data.reason}
                        onChange={e => setData('reason', e.target.value)}
                        className="rf-input rf-input--sm"
                        required
                    />
                    <button type="submit" disabled={processing} className="rf-btn-sm rf-btn-primary">
                        {processing ? '...' : 'Save'}
                    </button>
                </form>
            </td>
        </tr>
    );
}
