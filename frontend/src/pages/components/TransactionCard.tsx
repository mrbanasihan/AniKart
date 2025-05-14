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
        <div className="order-card">
            <img className="order-image" src={productImage} alt={productId} />
            <div className='order-each-info'>
                <h3 className="order-name">{productId}</h3>
                <p className="order-quantity">Quantity: {quantity}</p>
                <p className="order-status">Status: {status}</p>
                <p className="email">Email: {email}</p>
                <div>
                    <p className="order-date">Date Ordered: {dateOrdered}</p>
                    <p className="order-time">Time: {time}</p>
                </div>
            </div>
        </div>
    );
};