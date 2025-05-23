import React from 'react';

interface Product {
    productId: string;
    name: string;
    quantity: number;
    totalPrice: number;
    imageUrl: string;
}

interface Order {
    _id: string;
    products: Product[];
    status: number;
    email: string;
    dateOrdered: string;
    time: string;
}

interface OrderCardProps {
    order: Order;
    showApproveButton?: boolean;  // Admin
    showDeclineButton?: boolean;  // Admin
    showCancelButton?: boolean;   // Customer
    onApprove?: () => Promise<void>;
    onDecline?: () => Promise<void>;
    onCancel?: () => Promise<void>;
}

const getStatusLabel = (status: number): string => {
    switch (status) {
        case 0:
            return 'Pending';
        case 1:
            return 'Complete';
        case 2:
            return 'Canceled';
        default:
            return 'Unknown';
    }
};

const getStatusBorderColor = (status: number): string => {
    switch (status) {
        case 0:
            return 'border-t-yellow-400';
        case 1:
            return 'border-t-green-400';
        case 2:
            return 'border-t-red-400';
        default:
            return 'border-t-gray-300';
    }
};

export const OrderCard: React.FC<OrderCardProps> = ({
    order,
    showApproveButton,
    showDeclineButton,
    showCancelButton,
    onApprove,
    onDecline,
    onCancel,
}) => {
    // const userRole = localStorage.getItem('role');

    // const handleUpdateStatus = async (newStatus: number) => {
    //     try {
    //         const res = await fetch(`http://localhost:5000/transactions/${order._id}/update`, {
    //             method: 'PUT',
    //             headers: { 'Content-Type': 'application/json' },
    //             body: JSON.stringify({ status: newStatus }),
    //         });

    //         if (!res.ok) throw new Error('Failed to update order status');

    //         window.location.reload();
    //     } catch (err) {
    //         console.error('Error updating order:', err);
    //         alert('Failed to update order.');
    //     }
    // };

    const totalOrderPrice = order.products.reduce((sum, product) => sum + product.totalPrice, 0);

    return (
        <div
            className={`bg-white shadow-lg rounded-xl p-6 mb-6 border border-gray-200 border-t-8 ${getStatusBorderColor(
                order.status
            )} flex flex-col justify-between`}
        >
            <div className="mb-4 text-center">
                {/* Updated Transaction ID block */}
                <div className="text-center">
                    <p className="text-lg font-semibold text-gray-800">Transaction ID:</p>
                    <p className="text-sm font-normal text-gray-600 break-all mt-1">{order._id}</p>
                </div>

                <p className="text-sm text-gray-500 mt-2">
                    Date: {order.dateOrdered} | Time: {order.time}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                    Status:
                    <span
                        className={`font-semibold ml-2 ${
                            order.status === 1
                                ? 'text-green-600'
                                : order.status === 2
                                ? 'text-red-600'
                                : 'text-yellow-600'
                        }`}
                    >
                        {getStatusLabel(order.status)}
                    </span>
                </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Products Ordered</h3>
                {order.products.map((product, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center py-2 border-b last:border-b-0"
                    >
                        <div className="flex-grow">
                            <p className="font-medium text-gray-800">{product.name}</p>
                            <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                        </div>
                        <p className="text-lg font-bold text-green-700">
                            ₱{product.totalPrice.toFixed(2)}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-6 text-right border-t border-gray-300 pt-4">
                <p className="text-xl font-bold text-gray-800 w-full">
                    Total Price: ₱{totalOrderPrice.toFixed(2)}
                </p>
            </div>

            {(showApproveButton || showDeclineButton || showCancelButton || order.status === 0) && (
                <div className="mt-6 flex justify-center gap-4">
                    {showApproveButton && onApprove && (
                        <button
                            onClick={onApprove}
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                        >
                            Approve
                        </button>
                    )}
                    {showDeclineButton && onDecline && (
                        <button
                            onClick={onDecline}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        >
                            Decline
                        </button>
                    )}

                    {showCancelButton && onCancel && order.status === 0 && (
                        <button
                            onClick={onCancel}
                            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                        >
                            Cancel
                        </button>
                    )}

                    {/* Fallback buttons if none of the above props are provided and status is Pending */}
                    {/* {order.status === 0 &&
                        !showApproveButton &&
                        !showDeclineButton &&
                        !showCancelButton &&
                        userRole === 'admin' && (
                            <>
                                <button
                                    onClick={() => handleUpdateStatus(1)}
                                    className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                                >
                                    Confirm
                                </button>
                                <button
                                    onClick={() => handleUpdateStatus(2)}
                                    className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                                >
                                    Cancel
                                </button>
                            </>
                        )} */}
                </div>
            )}
        </div>
    );
};

export default OrderCard;













// import React from 'react';

// interface Product {
//     productId: string;
//     name: string;
//     quantity: number;
//     totalPrice: number;
//     imageUrl: string;
// }

// interface Order {
//     _id: string;
//     products: Product[];
//     status: number;
//     email: string;
//     dateOrdered: string;
//     time: string;
// }

// interface OrderCardProps {
//     order: Order;
//     showApproveButton?: boolean;
//     showDeclineButton?: boolean;
//     onApprove?: () => Promise<void>;
//     onDecline?: () => Promise<void>;
// }

// const getStatusLabel = (status: number): string => {
//     switch (status) {
//         case 0:
//             return 'Pending';
//         case 1:
//             return 'Complete';
//         case 2:
//             return 'Canceled';
//         default:
//             return 'Unknown';
//     }
// };

// const getStatusBorderColor = (status: number): string => {
//     switch (status) {
//         case 0:
//             return 'border-t-yellow-400';
//         case 1:
//             return 'border-t-green-400';
//         case 2:
//             return 'border-t-red-400';
//         default:
//             return 'border-t-gray-300';
//     }
// };

// export const OrderCard: React.FC<OrderCardProps> = ({
//     order,
//     showApproveButton,
//     showDeclineButton,
//     onApprove,
//     onDecline,
// }) => {
//     const userRole = localStorage.getItem('role');

//     const handleUpdateStatus = async (newStatus: number) => {
//         try {
//             const res = await fetch(`http://localhost:5000/transactions/${order._id}/update`, {
//                 method: 'PUT',
//                 headers: { 'Content-Type': 'application/json' },
//                 body: JSON.stringify({ status: newStatus }),
//             });

//             if (!res.ok) throw new Error('Failed to update order status');

//             window.location.reload();
//         } catch (err) {
//             console.error('Error updating order:', err);
//             alert('Failed to update order.');
//         }
//     };

//     const totalOrderPrice = order.products.reduce((sum, product) => sum + product.totalPrice, 0);

//     return (
//         <div
//             className={`bg-white shadow-lg rounded-xl p-6 mb-6 border border-gray-200 border-t-8 ${getStatusBorderColor(
//                 order.status
//             )} flex flex-col justify-between`}
//         >
//             <div className="mb-4 text-center">
//                 <h2 className="text-xl font-bold text-gray-800">
//                     Transaction ID:
//                     <br />
//                     <span className="font-normal block mt-1 break-all">{order._id}</span>
//                 </h2>
//                 <p className="text-sm text-gray-500 mt-2">
//                     Date: {order.dateOrdered} | Time: {order.time}
//                 </p>
//                 <p className="text-sm text-gray-500 mt-1">
//                     Status:
//                     <span
//                         className={`font-semibold ml-2 ${
//                             order.status === 1
//                                 ? 'text-green-600'
//                                 : order.status === 2
//                                 ? 'text-red-600'
//                                 : 'text-yellow-600'
//                         }`}
//                     >
//                         {getStatusLabel(order.status)}
//                     </span>
//                 </p>
//             </div>

//             <div className="bg-gray-50 p-4 rounded-lg">
//                 <h3 className="text-lg font-semibold text-gray-700 mb-3">Products Ordered</h3>
//                 {order.products.map((product, index) => (
//                     <div
//                         key={index}
//                         className="flex justify-between items-center py-2 border-b last:border-b-0"
//                     >
//                         <div className="flex-grow">
//                             <p className="font-medium text-gray-800">{product.name}</p>
//                             <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
//                         </div>
//                         <p className="text-lg font-bold text-green-700">
//                             ₱{product.totalPrice.toFixed(2)}
//                         </p>
//                     </div>
//                 ))}
//             </div>

//             <div className="mt-6 text-right border-t border-gray-300 pt-4">
//                 <p className="text-xl font-bold text-gray-800 w-full">
//                     Total Price: ₱{totalOrderPrice.toFixed(2)}
//                 </p>
//             </div>

//             {(showApproveButton || showDeclineButton || order.status === 0) && (
//                 <div className="mt-6 flex justify-center gap-4">
//                     {showApproveButton && onApprove && (
//                         <button
//                             onClick={onApprove}
//                             className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//                         >
//                             Approve
//                         </button>
//                     )}
//                     {showDeclineButton && onDecline && (
//                         <button
//                             onClick={onDecline}
//                             className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
//                         >
//                             Decline
//                         </button>
//                     )}

//                     {order.status === 0 && !showApproveButton && !showDeclineButton && (
//                         <>
//                             {userRole === 'admin' && (
//                                 <button
//                                     onClick={() => handleUpdateStatus(1)}
//                                     className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//                                 >
//                                     Confirm
//                                 </button>
//                             )}
//                             <button
//                                 onClick={() => handleUpdateStatus(2)}
//                                 className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
//                             >
//                                 Cancel
//                             </button>
//                         </>
//                     )}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default OrderCard;













// import React from 'react';

// interface Product {
//     productId: string;
//     name: string;
//     quantity: number;
//     totalPrice: number;
//     imageUrl: string;
// }

// type OrderStatus = 0 | 1 | 2;

// interface Order {
//     _id: string;
//     products: Product[];
//     status: OrderStatus;
//     email: string;
//     dateOrdered: string;
//     time: string;
// }

// interface OrderCardProps {
//     order: Order;
//     showCancelButton?: boolean;
//     onCancel?: () => void;
//     showApproveButton?: boolean;
//     showDeclineButton?: boolean;
//     onApprove?: () => void;
//     onDecline?: () => void;
// }

// const statusColors: Record<OrderStatus, string> = {
//     0: 'border-yellow-400',
//     1: 'border-green-400',
//     2: 'border-red-400',
// };

// const statusTextMap: Record<OrderStatus, string> = {
//     0: 'Pending',
//     1: 'Confirmed',
//     2: 'Cancelled',
// };

// const OrderCard: React.FC<OrderCardProps> = ({
//     order,
//     showCancelButton = false,
//     onCancel,
//     showApproveButton = false,
//     showDeclineButton = false,
//     onApprove,
//     onDecline,
// }) => {
//     const statusText = statusTextMap[order.status] || 'Unknown';

//     return (
//         <div
//             className={`relative bg-white shadow-md rounded-lg p-4 pb-20 mb-4 border-l-8 ${statusColors[order.status] || 'border-gray-300'}`}
//         >
//             <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center">
//                 <div className="w-full">
//                     <h4 className="font-semibold text-lg mb-2">Order ID: {order._id}</h4>

//                     <p className="text-gray-700 mb-1">
//                         <strong>Email:</strong> {order.email}
//                     </p>
//                     <p className="text-gray-700 mb-1">
//                         <strong>Date:</strong> {new Date(order.dateOrdered).toLocaleDateString()}
//                     </p>
//                     <p className="text-gray-700 mb-1">
//                         <strong>Time:</strong> {order.time}
//                     </p>

//                     <div className="mb-2 mt-4">
//                         <p className="font-semibold mb-2">Products:</p>
//                         <ul className="space-y-2">
//                             {order.products.map((product: Product, i) => (
//                                 <li key={i} className="flex items-center gap-4">
//                                     <img
//                                         src={product.imageUrl}
//                                         alt={product.name}
//                                         className="w-16 h-16 object-cover rounded"
//                                     />
//                                     <div>
//                                         <p className="text-gray-800 font-medium">{product.name}</p>
//                                         {product.totalPrice !== undefined && (
//                                             <p>Total: ₱{product.totalPrice.toFixed(2)}</p>
//                                         )}
//                                     </div>
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     <p className="mt-2 text-gray-800">
//                         <strong>Status:</strong> {statusText}
//                     </p>
//                 </div>
//             </div>

//             {(showCancelButton || showApproveButton || showDeclineButton) && (
//                 <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex justify-center gap-4">
//                     {showCancelButton && onCancel && order.status === 0 && (
//                         <button
//                             onClick={onCancel}
//                             className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                         >
//                             Cancel Order
//                         </button>
//                     )}
//                     {showApproveButton && (
//                         <button
//                             onClick={onApprove}
//                             className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//                         >
//                             Approve
//                         </button>
//                     )}
//                     {showDeclineButton && (
//                         <button
//                             onClick={onDecline}
//                             className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                         >
//                             Decline
//                         </button>
//                     )}
//                 </div>
//             )}
//         </div>
//     );
// };

// export default OrderCard;




// import React from 'react';

// interface Product {
//     productId?: {
//         name: string;
//     };
//     quantity: number;
// }

// type OrderStatus = 0 | 1 | 2;

// interface Order {
//     _id: string;
//     products: Product[];
//     status: OrderStatus;
//     userId?: {
//         email: string;
//     };
//     date?: string;
//     time?: string;
// }

// interface OrderCardProps {
//     order: Order;
//     statusText: string;
//     showCancelButton?: boolean;
//     onCancel?: () => void;
//     showApproveButton?: boolean;
//     showDeclineButton?: boolean;
//     onApprove?: () => void;
//     onDecline?: () => void;
// }

// const statusColors: Record<OrderStatus, string> = {
//     0: 'border-yellow-400',
//     1: 'border-green-400',
//     2: 'border-red-400',
// };

// const OrderCard: React.FC<OrderCardProps> = ({
//     order,
//     statusText,
//     showCancelButton = false,
//     onCancel,
//     showApproveButton = false,
//     showDeclineButton = false,
//     onApprove,
//     onDecline,
// }) => {
//     return (
//         <div
//             className={`bg-white shadow-md rounded-lg p-4 mb-4 border-l-8 ${statusColors[order.status] || 'border-gray-300'
//                 }`}
//         >
//             <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center">
//                 <div className="w-full">
//                     <h4 className="font-semibold text-lg mb-2">Order ID: {order._id}</h4>

//                     {order.userId?.email && (
//                         <p className="text-gray-700 mb-1">
//                             <strong>Email:</strong> {order.userId.email}
//                         </p>
//                     )}
//                     {order.date && (
//                         <p className="text-gray-700 mb-1">
//                             <strong>Date:</strong> {new Date(order.date).toLocaleDateString()}
//                         </p>
//                     )}
//                     {order.time && (
//                         <p className="text-gray-700 mb-1">
//                             <strong>Time:</strong> {order.time}
//                         </p>
//                     )}

//                     <div className="mb-2">
//                         <p className="font-semibold">Products:</p>
//                         <ul className="list-disc list-inside text-gray-800">
//                             {order.products.map((product, i) => (
//                                 <li key={i}>
//                                     {product.productId?.name || 'Unknown Product'} — Quantity:{' '}
//                                     {product.quantity}
//                                 </li>
//                             ))}
//                         </ul>
//                     </div>

//                     <p className="mt-2 text-gray-800">
//                         <strong>Status:</strong> {statusText}
//                     </p>
//                 </div>

//                 {(showCancelButton || showApproveButton || showDeclineButton) && (
//                     <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
//                         {showCancelButton && onCancel && order.status === 0 && (
//                             <button
//                                 onClick={onCancel}
//                                 className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                             >
//                                 Cancel Order
//                             </button>
//                         )}
//                         {showApproveButton && (
//                             <button
//                                 onClick={onApprove}
//                                 className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
//                             >
//                                 Approve
//                             </button>
//                         )}
//                         {showDeclineButton && (
//                             <button
//                                 onClick={onDecline}
//                                 className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
//                             >
//                                 Decline
//                             </button>
//                         )}
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default OrderCard;
