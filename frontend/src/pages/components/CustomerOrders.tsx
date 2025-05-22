import React, { useEffect, useState } from 'react';
import CustomerNavBar from './CustomerNavBar';
import OrderCard from './OrderCard';

interface Product {
    productId?: {
        name: string;
    };
    quantity: number;
}

type OrderStatus = 0 | 1 | 2;

interface Order {
    _id: string;
    products: Product[];
    status: OrderStatus;
}

const statusTextMap: Record<OrderStatus, string> = {
    0: 'Pending',
    1: 'Confirmed',
    2: 'Cancelled',
};

const CustomerOrders: React.FC = () => {
    const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
    const [confirmedOrders, setConfirmedOrders] = useState<Order[]>([]);
    const [canceledOrders, setCanceledOrders] = useState<Order[]>([]);

    useEffect(() => {
        fetchCustomerOrders();
    }, []);

    const fetchCustomerOrders = async () => {
        try {
            const userId = localStorage.getItem('user');
            if (!userId) {
                console.error('User ID not found in localStorage');
                return;
            }

            const response = await fetch(`http://localhost:5000/customer-orders/${userId}`);
            if (!response.ok) throw new Error('Failed to fetch customer orders');

            const data = await response.json();

            setPendingOrders(data.pendingOrders);
            setConfirmedOrders(data.confirmedOrders);
            setCanceledOrders(data.canceledOrders);
        } catch (error) {
            console.error('Error fetching customer orders:', error);
        }
    };

    const cancelOrder = async (orderId: string) => {
        try {
            const response = await fetch(`http://localhost:5000/cancel-order/${orderId}`, {
                method: 'DELETE',
            });

            const data = await response.json();
            if (data.success) {
                alert('Order cancelled successfully');
                fetchCustomerOrders();
            } else {
                alert('Failed to cancel order');
            }
        } catch (error) {
            console.error('Error cancelling order:', error);
        }
    };

    const renderOrders = (orders: Order[], title: string, showCancelButton = false) => (
        <>
            <h3 className="text-2xl font-semibold mb-4">{title}</h3>
            <div className={`customer-${title.toLowerCase().replace(/\s/g, '-')}`}>
                {orders.length === 0 ? (
                    <p className="text-gray-500">No {title.toLowerCase()}.</p>
                ) : (
                    orders.map(order => (
                        <OrderCard
                            key={order._id}
                            order={order}
                            statusText={statusTextMap[order.status]}
                            showCancelButton={showCancelButton}
                            onCancel={() => cancelOrder(order._id)}
                        />
                    ))
                )}
            </div>
        </>
    );

    return (
        <>
            <CustomerNavBar />
            <div className="customer-orders container mx-auto px-4 py-6">
                <h2 className="text-3xl font-bold mb-6">Manage Order Requests</h2>

                {/* Order counters */}
                <div className="flex gap-4 mb-8">
                    <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded shadow">
                        Pending: {pendingOrders.length}
                    </div>
                    <div className="bg-green-100 text-green-800 px-4 py-2 rounded shadow">
                        Confirmed: {confirmedOrders.length}
                    </div>
                    <div className="bg-red-100 text-red-800 px-4 py-2 rounded shadow">
                        Cancelled: {canceledOrders.length}
                    </div>
                </div>

                <div className="space-y-8">
                    {renderOrders(pendingOrders, 'Pending Orders', true)}
                    {renderOrders(confirmedOrders, 'Confirmed Orders')}
                    {renderOrders(canceledOrders, 'Cancelled Orders')}
                </div>
            </div>
        </>
    );
};

export default CustomerOrders;
