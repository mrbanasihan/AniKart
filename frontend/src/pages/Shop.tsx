import { useEffect, useState } from 'react';
import CustomerNavBar from './components/CustomerNavBar';
import { ProductCard } from "./components/ProductCard";
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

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

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const saveCart = (cart: CartItem[]) => {
    setCart(cart);
    localStorage.setItem('cart', JSON.stringify(cart));

    console.log("Cart items:", cart.map(item => ({
      _id: item._id,
      name: item.name,
      price: item.price,
      image: item.image,
      cartQuantity: item.cartQuantity
    })));
  };


  const addToCart = (product: Product) => {
    if (product.quantity < 0) {
      alert('This product is out of stock.');
      return;
    }

    const existingIndex = cart.findIndex((item) => item._id === product._id);
    let updatedCart: CartItem[];

    if (existingIndex !== -1) {
      const existingItem = cart[existingIndex];
      if (existingItem.cartQuantity < product.quantity) {
        updatedCart = cart.map((item, idx) =>
          idx === existingIndex
            ? { ...item, cartQuantity: item.cartQuantity + 1 }
            : item
        );
      } else {
        updatedCart = [...cart]; // Do nothing if stock is maxed
      }
    } else {
      updatedCart = [...cart, { ...product, cartQuantity: 1 }];
    }

    saveCart(updatedCart);
  };

  const removeFromCart = (id: string) => {
    // setCart(prevCart => prevCart.filter(item => item._id !== id));
    const updatedCart = cart.filter(item => item._id !== id);
    saveCart(updatedCart);
  };

  const decrementCartItem = (id: string) => {
    const updatedCart = cart
      .map(item =>
        item._id === id
          ? { ...item, cartQuantity: item.cartQuantity - 1 }
          : item
      )
      .filter(item => item.cartQuantity > 0); // Remove if quantity hits 0

    saveCart(updatedCart);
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
                        Qty: {item.cartQuantity} / {item.quantity}
                      </p>
                      <p className="text-sm text-gray-600">
                        Total: ₱{(item.price * item.cartQuantity).toFixed(2)}
                      </p>

                      {/* New decrement and increment controls */}
                      <div className="flex items-center gap-2 mt-1">
                        <button
                          onClick={() => decrementCartItem(item._id)}
                          className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
                        >
                          -
                        </button>
                        <span className="text-sm">{item.cartQuantity}</span>
                        <button
                          onClick={() => addToCart(item)}
                          className="px-2 py-1 bg-gray-200 hover:bg-gray-300 rounded text-sm"
                        >
                          +
                        </button>
                      </div>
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
                <button
                  onClick={() => navigate('/checkout')}
                  className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                >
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
