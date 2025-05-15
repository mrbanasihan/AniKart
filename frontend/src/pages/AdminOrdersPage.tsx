import { useEffect, useState } from "react";
import { OrderCard } from "./components/TransactionCard";
import { useNavigate } from "react-router-dom";
import AdminNavBar from "./components/AdminNavBar";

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
        <>
            <AdminNavBar/> {/* Navigation bar component */}
            <div className="min-h-screen p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Transaction</h2> {/* Title of the page */}
                {error && <p className="text-red-500">{error}</p>} {/* Display error message if any */}
                {orders.length === 0 ? (
                    <p className="text-gray-600">No orders found.</p> // If no orders, display message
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
                <button 
                    onClick={() => navigate('/shop')} 
                    className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                    Shop
                </button>
            </div>
        </>
    );
}

export default AdminOrdersPage;