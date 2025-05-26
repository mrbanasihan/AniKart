import React from 'react';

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
    // Compute total order price
    const totalOrderPrice = order.products.reduce((sum, product) => sum + (product.totalPrice || 0), 0);

    return (
        <div className="bg-white shadow-lg rounded-xl p-6 mb-6 border border-gray-200">
            <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800">Transaction ID: {order._id}</h2>
                <p className="text-sm text-gray-500">Date: {order.date ? new Date(order.date).toLocaleDateString() : 'N/A'} | Time: {order.time || 'N/A'}</p>
                <p className="text-sm text-gray-500">Status:
                    <span className={`font-semibold ml-2 ${
                        order.status === 1 ? "text-green-600" :
                        order.status === 2 ? "text-red-600" : "text-yellow-600"
                    }`}>
                        {statusText}
                    </span>
                </p>
                {order.userId?.email && (
                    <p className="text-gray-700 mb-1">
                        <strong>Email:</strong> {order.userId.email}
                    </p>
                )}
            </div>

            {/* Product List */}
            <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Products Ordered</h3>
                {order.products.map((product, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b last:border-b-0">
                        <div className="flex items-center gap-4 flex-grow">
                            {product.imageUrl && (
                                <img
                                    src={product.imageUrl}
                                    alt={product.name || 'Product'}
                                    className="w-16 h-16 object-cover rounded"
                                />
                            )}
                            <div>
                                <p className="font-medium text-gray-800">{product.name || 'Unknown Product'}</p>
                                <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                                <p className="text-sm text-gray-600">Price: ₱{product.price !== undefined ? product.price.toFixed(2) : '0.00'}</p>
                                <p className="text-sm text-gray-800 font-semibold">Total: ₱{product.totalPrice !== undefined ? product.totalPrice.toFixed(2) : '0.00'}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Ensure Total Price is Consistent */}
            <div className="mt-6 text-right border-t border-gray-300 pt-4">
                <p className="text-xl font-bold text-gray-800 w-full">Total Price: ₱{totalOrderPrice.toFixed(2)}</p>
            </div>

            {/* Buttons Section */}
            {(showCancelButton || showApproveButton || showDeclineButton) && (
                <div className="mt-6 flex flex-wrap gap-2 justify-center">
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
                    {showCancelButton && onCancel && order.status === 0 && (
                        <button
                            onClick={onCancel}
                            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition"
                        >
                            Cancel Order
                        </button>
                    )}
                </div>
            )}
        </div>
    );
};

export default OrderCard;
