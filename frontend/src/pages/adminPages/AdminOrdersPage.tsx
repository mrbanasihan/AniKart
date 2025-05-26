import React, { useEffect, useState } from 'react';
import AdminNavBar from '../components/AdminNavBar';
import OrderCard from '../components/OrderCard';

interface Product {
    productId?: string;
    name?: string;
    quantity: number;
    price?: number;
    totalPrice?: number;
    imageUrl?: string;
}

type OrderStatus = 0 | 1 | 2;

interface Order {
    _id: string;
    products: Product[];
    status: OrderStatus;
    userId?: {
        email: string;
    };
    date?: string;
    time?: string;
}

const statusTextMap: Record<OrderStatus, string> = {
    0: 'Pending',
    1: 'Confirmed',
    2: 'Cancelled',
};

const sortOptions = [
    { value: 'date-desc', label: 'Date (Newest)' },
    { value: 'date-asc', label: 'Date (Oldest)' },
];

const sortOrders = (orders: Order[], sortBy: string): Order[] => {
    return [...orders].sort((a, b) => {
        switch (sortBy) {
            case 'date-asc':
                return new Date(a.date || '').getTime() - new Date(b.date || '').getTime();
            case 'date-desc':
                return new Date(b.date || '').getTime() - new Date(a.date || '').getTime();
            default:
                return 0;
        }
    });
};

const AdminOrders: React.FC = () => {
    const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
    const [confirmedOrders, setConfirmedOrders] = useState<Order[]>([]);
    const [cancelledOrders, setCancelledOrders] = useState<Order[]>([]);

    const [pendingSort, setPendingSort] = useState('date-desc');
    const [confirmedSort, setConfirmedSort] = useState('date-desc');
    const [cancelledSort, setCancelledSort] = useState('date-desc');

    useEffect(() => {
        fetchAllOrders();
    }, []);

    const token = localStorage.getItem("token");
    const fetchAllOrders = async () => {
        try {
            const res = await fetch('http://localhost:5000/transactions', {
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            });

            if (!res.ok) throw new Error('Failed to fetch orders');
            const data: Order[] = await res.json();

            setPendingOrders(data.filter(o => o.status === 0));
            setConfirmedOrders(data.filter(o => o.status === 1));
            setCancelledOrders(data.filter(o => o.status === 2));
        } catch (error) {
            console.error(error);
        }
    };

    const approveOrder = async (id: string) => {
        try {
            const res = await fetch(`http://localhost:5000/update-transaction-status/${id}`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: 1 }),
            });

            const result = await res.json();
            if (result.success) {
                alert('Order approved');
                fetchAllOrders();
            } else {
                alert('Failed to approve order');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const declineOrder = async (id: string) => {
        try {
            const res = await fetch('http://localhost:5000/transactions/cancel', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify({ transactionId: id }),
            });
            const result = await res.json();
            if (result.success) {
                alert('Order declined');
                fetchAllOrders();
            } else {
                alert('Failed to decline order');
            }
        } catch (err) {
            console.error(err);
        }
    };

    const renderSortDropdown = (value: string, onChange: (val: string) => void) => (
        <select
            className="mb-4 px-2 py-1 border rounded text-sm"
            value={value}
            onChange={(e) => onChange(e.target.value)}
        >
            {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
        </select>
    );

    const renderOrders = (
        orders: Order[],
        title: string,
        sort: string,
        setSort: (val: string) => void,
        showApproveButton = false,
        showDeclineButton = false
    ) => (
        <div>
            <div className="flex items-center justify-between mb-2">
                <h2 className="text-3xl font-bold">{title}</h2>
                {renderSortDropdown(sort, setSort)}
            </div>
            <div className={`admin-orders-${title.toLowerCase().replace(/\s/g, '-')}`}
                 style={{ width: '100%' }}>
                {orders.length === 0 ? (
                    <p className="text-gray-500">No {title.toLowerCase()}.</p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {sortOrders(orders, sort).map(order => (
                            <OrderCard
                                key={order._id}
                                order={order}
                                statusText={statusTextMap[order.status]}
                                showApproveButton={showApproveButton}
                                showDeclineButton={showDeclineButton}
                                onApprove={() => approveOrder(order._id)}
                                onDecline={() => declineOrder(order._id)}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <>
            <AdminNavBar />
            <div className="admin-orders container mx-auto px-4 py-6 pt-18">
                <h1 className="text-4xl font-bold mb-6">Manage Order Requests</h1>

                {/* Order counters */}
                <div className="flex gap-4 mb-8">
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded shadow">
                        Pending: {pendingOrders.length}
                    </div>
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded shadow">
                        Confirmed: {confirmedOrders.length}
                    </div>
                    <div className="bg-red-100 text-red-800 px-4 py-2 rounded shadow">
                        Cancelled: {cancelledOrders.length}
                    </div>
                </div>

                <div className="space-y-10">
                    {renderOrders(pendingOrders, 'Pending Orders', pendingSort, setPendingSort, true, true)}
                    {renderOrders(confirmedOrders, 'Confirmed Orders', confirmedSort, setConfirmedSort)}
                    {renderOrders(cancelledOrders, 'Cancelled Orders', cancelledSort, setCancelledSort)}
                </div>
            </div>
        </>
    );
};

export default AdminOrders;
