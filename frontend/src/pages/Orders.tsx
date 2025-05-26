import { useEffect, useState } from "react";
import { OrderCard } from "./components/TransactionCard";
import { useNavigate } from "react-router-dom";
import CustomerNavBar from "./components/CustomerNavBar";

interface Product {
  productId: string;
  name: string;
  quantity: number;
  totalPrice: number;
  imageUrl: string;
}

interface Order {
  _id: string;
  products: Product[];
  status: number;
  email: string;
  dateOrdered: string;
  time: string;
}

const Order = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      navigate("/signin");
    }
  }, [navigate]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const email = localStorage.getItem("email");
        if (!email) {
          setError("User not logged in");
          return;
        }

        const token = localStorage.getItem("token");
        const res = await fetch(`http://localhost:5000/transactions/${email}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });

        if (res.status === 404) {
          setOrders([]);
          return;
        }

        if (!res.ok) throw new Error("Failed to fetch orders");

        const data = await res.json();

        if (!Array.isArray(data) || data.length === 0) {
          setOrders([]);
          return;
        }

        setOrders(data.map(order => ({
          ...order,
          products: order.products.map((product: any) => ({
            productId: product.productId,
            name: product.name || "Unnamed Product",
            quantity: product.quantity || 0,
            totalPrice: product.totalPrice || (product.quantity * (product.price || 0)),
            imageUrl: product.imageUrl || "", // ✅ Include image
          })),
        })));
      } catch (err: any) {
        console.error("Error fetching orders:", err);
        setError("No orders found.");
      }
    };

    fetchOrders();
  }, []);

  // Count each status
  const pendingOrders = orders.filter(order => order.status === 0);
  const confirmedOrders = orders.filter(order => order.status === 1);
  const cancelledOrders = orders.filter(order => order.status === 2);

  return (
    <>
      <CustomerNavBar />
      <div className="min-h-screen p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Transaction</h2>

        {/* Counters */}
        <div className="flex gap-4 mb-6">
          <div className="bg-yellow-200 text-yellow-800 px-4 py-2 rounded shadow">
            Pending: {pendingOrders.length}
          </div>
          <div className="bg-green-200 text-green-800 px-4 py-2 rounded shadow">
            Confirmed: {confirmedOrders.length}
          </div>
          <div className="bg-red-200 text-red-800 px-4 py-2 rounded shadow">
            Cancelled: {cancelledOrders.length}
          </div>
        </div>

        {error && <p className="text-red-500">{error}</p>}

        {/* PENDING ORDERS */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-yellow-700 mb-3">Pending Orders</h3>
          {pendingOrders.length === 0 ? (
            <p className="text-gray-500">No pending orders.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pendingOrders.map(order => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>

        {/* CONFIRMED ORDERS */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-green-700 mb-3">Confirmed Orders</h3>
          {confirmedOrders.length === 0 ? (
            <p className="text-gray-500">No confirmed orders.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {confirmedOrders.map(order => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>

        {/* CANCELLED ORDERS */}
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-red-700 mb-3">Cancelled Orders</h3>
          {cancelledOrders.length === 0 ? (
            <p className="text-gray-500">No cancelled orders.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cancelledOrders.map(order => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>

        <button
          onClick={() => navigate("/shop")}
          className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Shop
        </button>
      </div>
    </>
  );
};

export default Order;








// import { useEffect, useState } from "react";
// import { OrderCard } from "./components/TransactionCard";
// import { useNavigate } from "react-router-dom";
// import CustomerNavBar from "./components/CustomerNavBar";

// interface Product {
//   productId: string;
//   name: string;
//   quantity: number;
//   totalPrice: number;
//   imageUrl: string;
// }

// interface Order {
//   _id: string;
//   products: Product[];
//   status: number;
//   email: string;
//   dateOrdered: string;
//   time: string;
// }

// const Order = () => {
//   const navigate = useNavigate();
//   const [orders, setOrders] = useState<Order[]>([]);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (!user) {
//       navigate("/signin");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const email = localStorage.getItem("email");
//         if (!email) {
//           setError("User not logged in");
//           return;
//         }

//         const res = await fetch(`http://localhost:5000/transactions/${email}`);
//         if (res.status === 404) {
//           setOrders([]);
//           return;
//         }

//         if (!res.ok) throw new Error("Failed to fetch orders");

//         const data = await res.json();

//         if (!Array.isArray(data) || data.length === 0) {
//           setOrders([]);
//           return;
//         }

//         setOrders(data.map(order => ({
//           ...order,
//           products: order.products.map((product: any) => ({
//             productId: product.productId,
//             name: product.name || "Unnamed Product",
//             quantity: product.quantity || 0,
//             totalPrice: product.totalPrice || (product.quantity * (product.price || 0)),
//             imageUrl: product.imageUrl || "", // ✅ Include image
//           })),
//         })));
//       } catch (err: any) {
//         console.error("Error fetching orders:", err);
//         setError("No orders found.");
//       }
//     };

//     fetchOrders();
//   }, []);

//   // Count each status
//   const pendingOrders = orders.filter(order => order.status === 0);
//   const confirmedOrders = orders.filter(order => order.status === 1);
//   const cancelledOrders = orders.filter(order => order.status === 2);

//   return (
//     <>
//       <CustomerNavBar />
//       <div className="min-h-screen p-6">
//         <h2 className="text-2xl font-bold text-gray-800 mb-4">Order Transaction</h2>

//         {/* Counters */}
//         <div className="flex gap-4 mb-6">
//           <div className="bg-yellow-200 text-yellow-800 px-4 py-2 rounded shadow">
//             Pending: {pendingOrders.length}
//           </div>
//           <div className="bg-green-200 text-green-800 px-4 py-2 rounded shadow">
//             Confirmed: {confirmedOrders.length}
//           </div>
//           <div className="bg-red-200 text-red-800 px-4 py-2 rounded shadow">
//             Cancelled: {cancelledOrders.length}
//           </div>
//         </div>

//         {error && <p className="text-red-500">{error}</p>}

//         {/* PENDING ORDERS */}
//         <div className="mb-6">
//           <h3 className="text-xl font-semibold text-yellow-700 mb-3">Pending Orders</h3>
//           {pendingOrders.length === 0 ? (
//             <p className="text-gray-500">No pending orders.</p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {pendingOrders.map(order => (
//                 <OrderCard key={order._id} order={order} />
//               ))}
//             </div>
//           )}
//         </div>

//         {/* CONFIRMED ORDERS */}
//         <div className="mb-6">
//           <h3 className="text-xl font-semibold text-green-700 mb-3">Confirmed Orders</h3>
//           {confirmedOrders.length === 0 ? (
//             <p className="text-gray-500">No confirmed orders.</p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {confirmedOrders.map(order => (
//                 <OrderCard key={order._id} order={order} />
//               ))}
//             </div>
//           )}
//         </div>

//         {/* CANCELLED ORDERS */}
//         <div className="mb-6">
//           <h3 className="text-xl font-semibold text-red-700 mb-3">Cancelled Orders</h3>
//           {cancelledOrders.length === 0 ? (
//             <p className="text-gray-500">No cancelled orders.</p>
//           ) : (
//             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {cancelledOrders.map(order => (
//                 <OrderCard key={order._id} order={order} />
//               ))}
//             </div>
//           )}
//         </div>

//         <button
//           onClick={() => navigate("/shop")}
//           className="mt-6 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
//         >
//           Shop
//         </button>
//       </div>
//     </>
//   );
// };

// export default Order;
