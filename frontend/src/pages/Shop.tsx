import { useEffect, useState } from "react";
import { ProductCard } from "./components/ProductCard";
import { useNavigate } from "react-router-dom";

// Define the Product interface to type the product data
interface Product {
  _id: string;
  productName: string;
  productDescription: string;
  productPrice: number;
  productQuantity: number;
  productImage: string;
}

interface CartItem {
  productId: string;
  quantity: number;
}

// Define the Shop component
const Shop = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Fetch products from the server when the component mounts
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("http://localhost:5000/products");

        if (!res.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await res.json();
        setProducts(data);
      } catch (err: any) {
        console.error("Error fetching products:", err);
        setError("Error fetching products");
      }
    };

    fetchProducts(); 
  }, []);

  // Add product to the cart
  const handleAddToCart = (productId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(item => item.productId === productId);
      if (existingItem) {
        return prevCart.map(item => 
          item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prevCart, { productId, quantity: 1 }];
      }
    });
  };

  return (
    <div>
      {/* Header */}
      <header className="bg-green-600 text-white py-4 px-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <img src="/logo.png" alt="AniKart Logo" className="w-8 h-8 mr-2" />
            <h1 className="text-2xl font-bold">AniKart</h1>
          </div>

          <div className="flex items-center space-x-6">
            <button onClick={() => navigate('/shop')} className="text-white">Shop</button>
            <button onClick={() => navigate('/orders')} className="text-white">Orders</button>
            <span className="text-white">User</span>
          </div>
        </div>
      </header>

      <main className="flex mt-6">
        {/* Product Cards */}
        <div className="w-2/3 p-6">
          <h2 className="text-3xl font-semibold mb-4">Product List</h2>
          {error && <p>{error}</p>}
          <div className="grid grid-cols-3 gap-6">
            {products.map((product) => (
              <div key={product._id} className="bg-white p-4 shadow-lg rounded-md">
                <img src={product.productImage} alt={product.productName} className="w-full h-40 object-cover mb-4"/>
                <h3 className="text-xl font-semibold">{product.productName}</h3>
                <p className="text-sm text-gray-600">{product.productDescription}</p>
                <p className="text-lg font-bold mt-2">P{product.productPrice}</p>
                <p className="text-sm text-gray-600">Stock: {product.productQuantity}</p>
                <button 
                  onClick={() => handleAddToCart(product._id)} 
                  className="bg-blue-500 text-white py-2 px-4 rounded mt-4 w-full"
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Shopping Cart (Aside) */}
        <aside className="w-1/3 p-6 bg-gray-100">
          <h2 className="text-3xl font-semibold mb-4">Shopping Cart</h2>
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div>
              {cart.map((item) => (
                <div key={item.productId} className="flex justify-between mb-2">
                  <span>Product ID: {item.productId}</span>
                  <span>Quantity: {item.quantity}</span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </main>
    </div>
  );
};

export default Shop;
