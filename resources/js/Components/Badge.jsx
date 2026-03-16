export default function Badge({ children, variant = 'default' }) {
    const classes = {
        default:    'rf-badge rf-badge--default',
        admin:      'rf-badge rf-badge--admin',
        staff:      'rf-badge rf-badge--staff',
        customer:   'rf-badge rf-badge--customer',
        success:    'rf-badge rf-badge--success',
        warning:    'rf-badge rf-badge--warning',
        danger:     'rf-badge rf-badge--danger',
        info:       'rf-badge rf-badge--info',
        pending:    'rf-badge rf-badge--warning',
        delivered:  'rf-badge rf-badge--success',
        cancelled:  'rf-badge rf-badge--danger',
        shipped:    'rf-badge rf-badge--info',
        paid:       'rf-badge rf-badge--success',
    };

    return (
        <span className={classes[variant] ?? classes.default}>
            {children}
        </span>
    );
}
