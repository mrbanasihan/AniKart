import React from 'react';

interface Product {
    productId: string;
    name: string;
    quantity: number;
    totalPrice: number;
    imageUrl: string; // Add image field
    price?: number; // Add price field for linter fix
}


interface Order {
    _id: string;
    products: Product[];
    status: number;
    email: string;
    dateOrdered: string;
    time: string;
    date?: string;
}

interface OrderCardProps {
    order: Order;
}

// Helper function to convert status number to text
const getStatusLabel = (status: number): string => {
    switch (status) {
        case 0: return "Pending";
        case 1: return "Complete";
        case 2: return "Canceled";
        default: return "Unknown";
    }
};

export const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
    const userType = localStorage.getItem("userType");

    const handleUpdateStatus = async (newStatus: number) => {
        try {
            const token = localStorage.getItem("token");
            let res;

            if (newStatus === 2) {
                // cancel order: delete
                res = await fetch(`http://localhost:5000/cancel-order/${order._id}`, {
                    method: "DELETE",
                    headers: { 'Authorization': `Bearer ${token}`, "Content-Type": "application/json" }
                });
                if (!res.ok) throw new Error("Failed to cancel order");

                alert("Order has been successfully cancelled.");
            } else {
                res = await fetch(`http://localhost:5000/transactions/${order._id}/update`, {
                    method: "PUT",
                    headers: { 'Authorization': `Bearer ${token}`, "Content-Type": "application/json" },
                    body: JSON.stringify({ status: newStatus }),
                });
            }

            if (!res.ok) throw new Error("Failed to update order status");

            window.location.reload(); // Refresh orders after update
        } catch (err) {
            console.error("Error updating order:", err);
            alert("Failed to update order.");
        }
    };

    // Compute total order price
    const totalOrderPrice = order.products.reduce((sum, product) => sum + product.totalPrice, 0);

    return (
        <div className="bg-white shadow-lg rounded-xl p-6 mb-6 border border-gray-200">
            <div className="mb-4">
                <h2 className="text-xl font-bold text-gray-800">Transaction ID: {order._id}</h2>
                <p className="text-sm text-gray-500">Date: {(order.date || order.dateOrdered) ? new Date(order.date || order.dateOrdered).toLocaleDateString() : 'N/A'} | Time: {order.time || 'N/A'}</p>
                <p className="text-sm text-gray-500">Status:
                    <span className={`font-semibold ml-2 ${order.status === 1 ? "text-green-600" :
                        order.status === 2 ? "text-red-600" : "text-yellow-600"
                        }`}>
                        {order.status === 0 ? "Pending" : order.status === 1 ? "Complete" : "Canceled"}
                    </span>
                </p>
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
                                    alt={product.name}
                                    className="w-16 h-16 object-cover rounded"
                                />
                            )}
                            <div>
                                <p className="font-medium text-gray-800">{product.name}</p>
                                <p className="text-sm text-gray-600">Quantity: {product.quantity}</p>
                                <p className="text-sm text-gray-600">Price: ₱{product.price !== undefined ? product.price.toFixed(2) : '0.00'}</p>
                                <p className="text-sm text-gray-800 font-semibold">Total: ₱{product.totalPrice?.toFixed(2)}</p>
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
            {order.status === 0 && (
                <div className="mt-6 flex space-x-4">
                    {/* Admin can Confirm or Cancel */}
                    {userType === "admin" && (
                        <button
                            onClick={() => handleUpdateStatus(1)} // Confirm order
                            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition w-full"
                        >
                            Confirm
                        </button>
                    )}

                    {/* Both Admin & Customer can Cancel */}
                    <button
                        onClick={() => handleUpdateStatus(2)} // Cancel order
                        className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition w-full"
                    >
                        Cancel
                    </button>
                </div>
            )}
        </div>
    );
};