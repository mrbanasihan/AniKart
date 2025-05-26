import React, { useEffect, useState } from 'react';
import AdminNavBar from '../components/AdminNavBar';
import OrderCard from '../components/OrderCard';

interface Product {
    productId?: {
        name: string;
    };
    quantity: number;
}

type OrderStatus = 0 | 1 | 2;

interface Order {
    _id: string;
    userId?: {
        email: string;
    };
    products: Product[];
    status: OrderStatus;
    date: string;
    time: string;
}

const statusTextMap: Record<OrderStatus, string> = {
    0: 'Pending',
    1: 'Confirmed',
    2: 'Cancelled',
};

const AdminOrders: React.FC = () => {
    const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
    const [confirmedOrders, setConfirmedOrders] = useState<Order[]>([]);
    const [cancelledOrders, setCancelledOrders] = useState<Order[]>([]);

    useEffect(() => {
        fetchAllOrders();
    }, []);

    const token = localStorage.getItem("token");
    const fetchAllOrders = async () => {
        try {
            const token = localStorage.getItem("token");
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

            if (!res.ok) {
                const errorResponse = await res.json().catch(() => ({}));
                console.error('Server responded with error:', errorResponse);
                throw new Error(errorResponse.message || `HTTP error! status: ${res.status}`);
            }

            const result = await res.json();
            console.log('Approval result:', result); 
            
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
            const token = localStorage.getItem("token");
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

    const renderOrders = (
        orders: Order[],
        title: string,
        showApproveButton = false,
        showDeclineButton = false
    ) => (
        <>
            <h2 className="text-3xl font-bold mb-4">{title}</h2>
            <div className={`admin-orders-${title.toLowerCase().replace(/\s/g, '-')}`}>
                {orders.length === 0 ? (
                    <p className="text-gray-500">No {title.toLowerCase()}.</p>
                ) : (
                    orders.map(order => (
                        <OrderCard
                            key={order._id}
                            order={order}
                            statusText={statusTextMap[order.status]}
                            showApproveButton={showApproveButton}
                            showDeclineButton={showDeclineButton}
                            onApprove={() => approveOrder(order._id)}
                            onDecline={() => declineOrder(order._id)}
                        />
                    ))
                )}
            </div>
        </>
    );

    return (
        <>
            <AdminNavBar />
            <div className="admin-orders container mx-auto px-4 py-6">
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

                <div className="space-y-8">
                    {renderOrders(pendingOrders, 'Pending Orders', true, true)}
                    {renderOrders(confirmedOrders, 'Confirmed Orders')}
                    {renderOrders(cancelledOrders, 'Cancelled Orders')}
                </div>
            </div>
        </>
    );
};

export default AdminOrders;

// import React, { useEffect, useState } from 'react';
// import AdminNavBar from '../components/AdminNavBar';
// import OrderCard from '../components/OrderCard';

// interface Product {
//     productId?: {
//         name: string;
//     };
//     quantity: number;
// }

// type OrderStatus = 0 | 1 | 2;

// interface Order {
//     _id: string;
//     userId?: {
//         email: string;
//     };
//     products: Product[];
//     status: OrderStatus;
//     date: string;
//     time: string;
// }

// const statusTextMap: Record<OrderStatus, string> = {
//     0: 'Pending',
//     1: 'Confirmed',
//     2: 'Cancelled',
// };

// const AdminOrders: React.FC = () => {
//     const [pendingOrders, setPendingOrders] = useState<Order[]>([]);
//     const [confirmedOrders, setConfirmedOrders] = useState<Order[]>([]);
//     const [cancelledOrders, setCancelledOrders] = useState<Order[]>([]);

//     useEffect(() => {
//         fetchAllOrders();
//     }, []);

//     const fetchAllOrders = async () => {
//         try {
//             const res = await fetch('http://localhost:5000/transactions');
//             if (!res.ok) throw new Error('Failed to fetch orders');
//             const data: Order[] = await res.json();

//             setPendingOrders(data.filter(o => o.status === 0));
//             setConfirmedOrders(data.filter(o => o.status === 1));
//             setCancelledOrders(data.filter(o => o.status === 2));
//         } catch (error) {
//             console.error(error);
//         }
//     };

//     const approveOrder = async (id: string) => {
//         try {
//             const res = await fetch('http://localhost:5000/update-transaction-status', {
//                 method: 'PUT',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ transactionId: id, status: 1 }),
//             });
//             const result = await res.json();
//             if (result.success) {
//                 alert('Order approved');
//                 fetchAllOrders();
//             } else {
//                 alert('Failed to approve order');
//             }
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     const declineOrder = async (id: string) => {
//         try {
//             const res = await fetch('http://localhost:5000/transactions/cancel', {
//                 method: 'POST',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ transactionId: id }),
//             });
//             const result = await res.json();
//             if (result.success) {
//                 alert('Order declined');
//                 fetchAllOrders();
//             } else {
//                 alert('Failed to decline order');
//             }
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     const renderOrders = (
//         orders: Order[],
//         title: string,
//         showApproveButton = false,
//         showDeclineButton = false
//     ) => (
//         <>
//             <h2 className="text-3xl font-bold mb-4">{title}</h2>
//             <div className={`admin-orders-${title.toLowerCase().replace(/\s/g, '-')}`}>
//                 {orders.length === 0 ? (
//                     <p className="text-gray-500">No {title.toLowerCase()}.</p>
//                 ) : (
//                     orders.map(order => (
//                         <OrderCard
//                             key={order._id}
//                             order={order}
//                             statusText={statusTextMap[order.status]}
//                             showApproveButton={showApproveButton}
//                             showDeclineButton={showDeclineButton}
//                             onApprove={() => approveOrder(order._id)}
//                             onDecline={() => declineOrder(order._id)}
//                         />
//                     ))
//                 )}
//             </div>
//         </>
//     );

//     return (
//         <>
//             <AdminNavBar />
//             <div className="admin-orders container mx-auto px-4 py-6">
//                 <h1 className="text-4xl font-bold mb-6">Manage Order Requests</h1>

//                 {/* Order counters */}
//                 <div className="flex gap-4 mb-8">
//                     <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded shadow">
//                         Pending: {pendingOrders.length}
//                     </div>
//                     <div className="bg-green-100 text-green-800 px-4 py-2 rounded shadow">
//                         Confirmed: {confirmedOrders.length}
//                     </div>
//                     <div className="bg-red-100 text-red-800 px-4 py-2 rounded shadow">
//                         Cancelled: {cancelledOrders.length}
//                     </div>
//                 </div>

//                 <div className="space-y-8">
//                     {renderOrders(pendingOrders, 'Pending Orders', true, true)}
//                     {renderOrders(confirmedOrders, 'Confirmed Orders')}
//                     {renderOrders(cancelledOrders, 'Cancelled Orders')}
//                 </div>
//             </div>
//         </>
//     );
// };

// export default AdminOrders;
