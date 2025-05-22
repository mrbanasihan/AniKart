import React from 'react';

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
    userId?: {
        email: string;
    };
    date?: string;
    time?: string;
}

interface OrderCardProps {
    order: Order;
    statusText: string;
    showCancelButton?: boolean;
    onCancel?: () => void;
    showApproveButton?: boolean;
    showDeclineButton?: boolean;
    onApprove?: () => void;
    onDecline?: () => void;
}

const statusColors: Record<OrderStatus, string> = {
    0: 'border-yellow-400',
    1: 'border-green-400',
    2: 'border-red-400',
};

const OrderCard: React.FC<OrderCardProps> = ({
    order,
    statusText,
    showCancelButton = false,
    onCancel,
    showApproveButton = false,
    showDeclineButton = false,
    onApprove,
    onDecline,
}) => {
    return (
        <div
            className={`bg-white shadow-md rounded-lg p-4 mb-4 border-l-8 ${statusColors[order.status] || 'border-gray-300'
                }`}
        >
            <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center">
                <div className="w-full">
                    <h4 className="font-semibold text-lg mb-2">Order ID: {order._id}</h4>

                    {order.userId?.email && (
                        <p className="text-gray-700 mb-1">
                            <strong>Email:</strong> {order.userId.email}
                        </p>
                    )}
                    {order.date && (
                        <p className="text-gray-700 mb-1">
                            <strong>Date:</strong> {new Date(order.date).toLocaleDateString()}
                        </p>
                    )}
                    {order.time && (
                        <p className="text-gray-700 mb-1">
                            <strong>Time:</strong> {order.time}
                        </p>
                    )}

                    <div className="mb-2">
                        <p className="font-semibold">Products:</p>
                        <ul className="list-disc list-inside text-gray-800">
                            {order.products.map((product, i) => (
                                <li key={i}>
                                    {product.productId?.name || 'Unknown Product'} — Quantity:{' '}
                                    {product.quantity}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <p className="mt-2 text-gray-800">
                        <strong>Status:</strong> {statusText}
                    </p>
                </div>

                {(showCancelButton || showApproveButton || showDeclineButton) && (
                    <div className="mt-4 md:mt-0 flex flex-wrap gap-2">
                        {showCancelButton && onCancel && order.status === 0 && (
                            <button
                                onClick={onCancel}
                                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                            >
                                Cancel Order
                            </button>
                        )}
                        {showApproveButton && (
                            <button
                                onClick={onApprove}
                                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                            >
                                Approve
                            </button>
                        )}
                        {showDeclineButton && (
                            <button
                                onClick={onDecline}
                                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                            >
                                Decline
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default OrderCard;
    