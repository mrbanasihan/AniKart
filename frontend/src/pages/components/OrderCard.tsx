// for the customer side

import React from 'react';
// import { OrderCard } from './TransactionCard';

interface Product {
    productId?: {
        productName: string;
    };
    quantity: number;
}

type OrderStatus = 0 | 1 | 2;

interface Order {
    _id: string;
    products: Product[];
    status: OrderStatus; // use union type here
}

interface TransactionCardProps {
    order: Order;
    statusText: string;
    showCancelButton?: boolean;
    onCancel?: () => void;
}

const statusColors: Record<OrderStatus, string> = {
    0: 'border-yellow-400',
    1: 'border-green-400',
    2: 'border-red-400',
};

const OrderCard: React.FC<TransactionCardProps> = ({
    order,
    statusText,
    showCancelButton = false,
    onCancel,
}) => {
    return (
        <div
            className={`bg-white shadow-md rounded-lg p-4 mb-4 border-l-8 ${statusColors[order.status] || 'border-gray-300'
                }`}
        >
            <div className="flex flex-col md:flex-row md:justify-between items-start md:items-center">
                <div>
                    <h4 className="font-semibold text-lg mb-2">Order ID: {order._id}</h4>
                    <div>
                        <p className="font-semibold">Products:</p>
                        <ul className="list-disc list-inside">
                            {order.products.map((product, i) => (
                                <li key={i}>
                                    {product.productId?.productName || 'Unknown Product'} — Quantity: {product.quantity}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <p className="mt-2">
                        <strong>Status:</strong> {statusText}
                    </p>
                </div>

                {showCancelButton && onCancel && order.status === 0 && (
                    <button
                        onClick={onCancel}
                        className="mt-4 md:mt-0 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                    >
                        Cancel Order
                    </button>
                )}
            </div>
        </div>
    );
};

export default OrderCard;
