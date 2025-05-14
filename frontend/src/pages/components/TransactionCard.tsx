import React from 'react';

// This component displays the details of an order
interface Order {
    _id: string;
    productId: string;
    quantity: number;
    status: string;
    email: string;
    dateOrdered: string;
    time: string;
    productImage: string;
}

// This interface defines the props that the OrderCard component will receive
interface OrderCardProps {
    order: Order;
}

// The OrderCard component displays order information
export const OrderCard: React.FC<OrderCardProps> = ({ order }) => {
    const {
        productId,
        quantity,
        status,
        email,
        dateOrdered,
        time,
        productImage
    } = order;

    return ( // This component displays the order details in a card format
        <div className="bg-white shadow-md rounded-lg p-4 flex flex-col md:flex-row items-center">
            <img
                className="w-24 h-24 object-cover rounded-md md:mr-4"
                src={productImage}
                alt={productId}
            />
            <div className="flex flex-col space-y-2">
                <h3 className="text-lg font-semibold text-gray-800">{productId}</h3>
                <p className="text-sm text-gray-600">Quantity: {quantity}</p>
                <p className="text-sm text-gray-600">Status: {status}</p>
                <p className="text-sm text-gray-600">Email: {email}</p>
                <div className="text-sm text-gray-600">
                    <p>Date Ordered: {dateOrdered}</p>
                    <p>Time: {time}</p>
                </div>
            </div>
        </div>
    );
};