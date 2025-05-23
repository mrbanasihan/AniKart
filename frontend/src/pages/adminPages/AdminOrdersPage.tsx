import { useEffect, useState } from "react";
import AdminNavBar from "../components/AdminNavBar";
import { OrderCard } from "../components/TransactionCard";
import { useNavigate } from 'react-router-dom'; 


// Define the product structure inside an order
interface Product {
    productId: string;
    name: string;
    quantity: number;
    totalPrice: number;
    imageUrl: string; // ✅ Add image field
}

// Define the Order interface
interface Order {
    _id: string;
    products: Product[]; // ✅ Ensure products exist
    status: number; // ✅ Status stored as a number (0 = Pending, 1 = Complete, 2 = Canceled)
    email: string;
    dateOrdered: string;
    time: string;
}

// Define the Order component
const AdminOrdersPage = () => {    
    const [orders, setOrders] = useState<Order[]>([]);
    const [error, setError] = useState<string | null>(null); // Track errors
    const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    const userRole = localStorage.getItem("role"); // Get user role from local storage
    if (userRole !== "admin") {
      navigate("/signin"); // Redirect to login if not admin
    }
  }, [navigate]);

    // Fetch orders from the server when the component mounts
    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const res = await fetch("http://localhost:5000/transactions"); // ✅ Correct route

                if (!res.ok) throw new Error("Failed to fetch orders");

                const data = await res.json();

                if (!Array.isArray(data) || data.length === 0) { // ✅ Handle empty response
                    setOrders([]);
                    return;
                }

                setOrders(data.map(order => ({
                    _id: order._id,
                    status: order.status,
                    email: order.email,
                    dateOrdered: order.date,
                    time: order.time,
                    products: order.products.length > 0 ? order.products.map((product: any) => ({
                        productId: product.productId,
                        name: product.name, 
                        quantity: product.quantity, 
                        totalPrice: product.totalPrice,
                    })) : []
                })));
            } catch (err: any) {
                console.error("Error fetching orders:", err);
                setError("No orders found.");
            }
        };

        fetchOrders();
    }, []);

    return (
        <>
            <AdminNavBar/>
            <div className="min-h-screen p-15">
                {error && <p className="text-red-500">{error}</p>} {/* Display error message if any */}
                {orders.length === 0 ? (
                    <p className="text-gray-600 pt-24">No orders found.</p> // ✅ Prevent crashing if no orders exist
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {orders.map(order => (
                            <OrderCard key={order._id} order={order} />
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}

export default AdminOrdersPage;
