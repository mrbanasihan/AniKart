import { useEffect, useState } from 'react';
import CustomerNavBar from './components/CustomerNavBar';
import { useNavigate } from 'react-router-dom';

interface CartItem {
    _id: string;
    name: string;
    price: number;
    image: string;
    cartQuantity: number;
}

const CheckoutPage = () => {
    const navigate = useNavigate();
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isProcessing, setIsProcessing] = useState(false);

    useEffect(() => {
        const storedCart = localStorage.getItem('cart');
        if (storedCart) {
            setCart(JSON.parse(storedCart));
        }
    }, []);

    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.cartQuantity,
        0
    );

    const handleConfirmOrder = async () => {
    const userId = localStorage.getItem('userId');
    const email = localStorage.getItem('email');
    const token = localStorage.getItem("token");

    console.log('User info:', { userId, email });

    if (!userId || !email || !token || cart.length === 0) {
        alert('Missing user information or cart is empty.');
        return;
    }

    setIsProcessing(true);

    const currentDate = new Date();
    const currentTime = currentDate.toTimeString().split(' ')[0];

    const products = cart.map((item) => ({
        productId: item._id,
        name: item.name, // ✅ Include name
        price: item.price, // ✅ Include price
        quantity: item.cartQuantity,
    }));

    console.log('Checkout products:', products); // ✅ Log product details

    try {
        const token = localStorage.getItem("token");
        const res = await fetch('http://localhost:5000/transactions', {
            method: 'POST',
            headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
            body: JSON.stringify({
                products,
                status: 0, 
                date: currentDate,
                time: currentTime,
                userId,
                email,
            }),
        });

        const data = await res.json();

        if (!res.ok) {
            if (res.status === 403) {
                // Handle suspended account
                alert('Your account is suspended. Please contact support.');
                // Optionally redirect or show suspension message
                return;
            }
            throw new Error(data.message || 'Failed to add transaction');
        }

        if (res.ok && data.success) {
            alert('Order placed successfully!');
            localStorage.removeItem('cart');  
            setCart([]);                     
            navigate('/my-orders');
        } else {
            alert(data.message || 'Failed to place order.');
        }
    } catch (err) {
        console.error('Checkout error:', err);
        alert('Something went wrong while placing your order.');
    } finally {
        setIsProcessing(false);
    }
};

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <CustomerNavBar />

            <main className="flex flex-col max-w-3xl mx-auto p-6">
                <h2 className="text-2xl font-bold mb-6 text-green-700">Checkout</h2>

                {cart.length === 0 ? (
                    <p className="text-gray-500">Your cart is empty.</p>
                ) : (
                    <>
                        <ul className="divide-y mb-4">
                            {cart.map((item) => (
                                <li
                                    key={item._id}
                                    className="py-4 flex justify-between items-start"
                                >
                                    <div>
                                        <p className="font-semibold">{item.name}</p>
                                        <p className="text-sm text-gray-600">
                                            Qty: {item.cartQuantity}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            Total: ₱{(item.price * item.cartQuantity).toFixed(2)}
                                        </p>
                                    </div>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-20 h-20 object-cover rounded"
                                    />
                                </li>
                            ))}
                        </ul>

                        <div className="text-right text-lg font-semibold mb-6">
                            Total: ₱{totalPrice.toFixed(2)}
                        </div>

                        <p className="mb-2 text-gray-600">
                            <strong>Mode of Transaction:</strong> Cash on Delivery (COD)
                        </p>

                        <button
                            onClick={handleConfirmOrder}
                            disabled={isProcessing}
                            className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition"
                        >
                            {isProcessing ? 'Processing...' : 'Confirm Order'}
                        </button>
                    </>
                )}
            </main>
        </div>
    );
};

export default CheckoutPage;