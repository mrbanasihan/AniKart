import { useEffect, useState } from "react";
import { OrderCard } from "./components/TransactionCard";
import { useNavigate } from "react-router-dom";

// Define the Order interface to type the order data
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

// Define the Order component
const Order = () => {
    const navigate = useNavigate();
    
    const [orders, setOrders] = useState<Order[]>([]);
    const [error, setError] = useState<string | null>(null); // Track errors

    // Fetch orders from the server when the component mounts
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch("http://localhost:5000/transactions");

                // Check if the response is successful
                if (!res.ok) {
                    throw new Error("Failed to fetch orders");
                }

                const data = await res.json();
                setOrders(data); // Set fetched orders
            } catch (err: any) {
                console.error("Error fetching orders:", err);
                setError("Error fetching orders");
            }
        };

        fetchOrders(); // Call the function to fetch orders
    }, []); 

    return (
        <div>
            <h2>Order Transaction</h2> {/* Title of the page */}
            {error && <p>{error}</p>} {/* Display error message if any */}
            {orders.length === 0 ? (
                <p>No orders found.</p> // If no orders, display message
            ) : (
                <div className="app">
                    <div className='product-cart-cont'>
                        <div className="product-list">
                            {orders.map(order => ( // Map through orders and render OrderCard for each order
                                <OrderCard
                                    order={order}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            )}
            <button onClick={() => navigate('/shop')}>Shop</button>
        </div>
    );
}

export default Order;