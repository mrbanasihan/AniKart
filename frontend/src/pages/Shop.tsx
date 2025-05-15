import { useEffect, useState } from 'react';
import CustomerNavBar from './components/CustomerNavBar';
import { ProductCard } from "./components/ProductCard";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  type: number;
  image: string;
}

interface CartItem extends Product {
  cartQuantity: number;
}

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data = await res.json();
        setProducts(data);
      } catch (err: any) {
        console.error('Error fetching products:', err);
        setError('Error fetching products');
      }
    };

    fetchProducts();
  }, []);

  const addToCart = (product: Product) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item._id === product._id);
      if (existing) {
        return prevCart.map(item =>
          item._id === product._id
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, cartQuantity: 1 }];
      }
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prevCart => prevCart.filter(item => item._id !== id));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <CustomerNavBar />

      <main className="flex flex-grow p-6 space-x-6 max-w-7xl mx-auto">
        {/* Product Grid */}
        <section className="flex-1">
          <h2 className="text-2xl font-bold mb-6 text-green-700">Products</h2>
          {error && <p className="text-red-500">{error}</p>}
          {products.length === 0 && !error ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}
        </section>

        {/* Shopping Cart */}
        <aside className="w-80 bg-white rounded-lg shadow-md p-4 flex flex-col">
          <h2 className="text-xl font-bold mb-4 text-green-700">Shopping Cart</h2>
          {cart.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            <>
              <ul className="flex-grow overflow-auto divide-y">
                {cart.map(item => (
                  <li
                    key={item._id}
                    className="py-2 flex justify-between items-start"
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
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-500 text-lg font-bold"
                    >
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t pt-3 mt-3">
                <p className="font-semibold text-lg text-right">
                  Total: ₱{totalPrice.toFixed(2)}
                </p>
                <button className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">
                  Checkout
                </button>
              </div>
            </>
          )}
        </aside>
      </main>
    </div>
  );
};

export default Shop;
