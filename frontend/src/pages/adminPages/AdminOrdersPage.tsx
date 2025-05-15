import { useEffect, useState } from "react";
import AdminNavBar from "../components/AdminNavBar";
import { OrderCard } from "../components/TransactionCard";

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
const AdminOrdersPage = () => {    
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
        <>
            <AdminNavBar/> {/* Navigation bar component */}
            <div className="min-h-screen p-6">
                {error && <p className="text-red-500">{error}</p>} {/* Display error message if any */}
                {orders.length === 0 ? (
                    <p className="text-gray-600 pt-24">No orders found.</p> // If no orders, display message
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {orders.map(order => ( // Map through orders and render OrderCard for each order
                            <OrderCard
                                key={order._id}
                                order={order}
                            />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default AdminOrdersPage;