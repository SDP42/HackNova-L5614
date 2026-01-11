// Card Component
export const Card = ({ children, title, action, className = "" }) => (
    <div 
        className={`bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden ${className}`}
    >
        {(title || action) && (
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                {title && <h3 className="font-semibold text-lg text-gray-900">{title}</h3>}
                {action && <div>{action}</div>}
            </div>
        )}
        <div className="p-6">
            {children}
        </div>
    </div>
);

// Status Badge Component
export const StatusBadge = ({ status }) => {
    const statusKey = status?.toLowerCase().replace(' ', '_').replace('-', '_');
    
    const statusStyles = {
        pending: {
            background: 'rgba(245, 158, 11, 0.15)',
            color: '#f59e0b',
            border: '1px solid rgba(245, 158, 11, 0.3)'
        },
        assigned: {
            background: 'rgba(59, 130, 246, 0.15)',
            color: '#3b82f6',
            border: '1px solid rgba(59, 130, 246, 0.3)'
        },
        picked_up: {
            background: 'rgba(139, 92, 246, 0.15)',
            color: '#8b5cf6',
            border: '1px solid rgba(139, 92, 246, 0.3)'
        },
        in_transit: {
            background: 'rgba(6, 182, 212, 0.15)',
            color: '#06b6d4',
            border: '1px solid rgba(6, 182, 212, 0.3)'
        },
        delivered: {
            background: 'rgba(16, 185, 129, 0.15)',
            color: '#10b981',
            border: '1px solid rgba(16, 185, 129, 0.3)'
        },
        cancelled: {
            background: 'rgba(239, 68, 68, 0.15)',
            color: '#ef4444',
            border: '1px solid rgba(239, 68, 68, 0.3)'
        },
        paid: {
            background: 'rgba(16, 185, 129, 0.2)',
            color: '#10b981',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            fontWeight: 'bold'
        }
    };

    const style = statusStyles[statusKey] || {
        background: 'rgba(148, 163, 184, 0.15)',
        color: '#94a3b8',
        border: '1px solid rgba(148, 163, 184, 0.3)'
    };

    return (
        <span 
            className="px-3 py-1 rounded-full text-xs font-medium border capitalize"
            style={style}
        >
            {status}
        </span>
    );
};
