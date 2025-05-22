// src/pages/Shop.tsx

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
  type: number; // 1 = Crop, 2 = Poultry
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

  const [sortField, setSortField] = useState<'name' | 'price' | 'quantity'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [typeFilter, setTypeFilter] = useState<'all' | 1 | 2>('all');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch('http://localhost:5000/products');
        if (!res.ok) throw new Error('Failed to fetch products');
        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err: any) {
        console.error('Error fetching products:', err);
        setError('Error fetching products');
      }
    };
    fetchProducts();
  }, []);

  useEffect(() => {
    const storedCart = localStorage.getItem('cart');
    if (storedCart) {
      setCart(JSON.parse(storedCart));
    }
  }, []);

  const saveCart = (cart: CartItem[]) => {
    setCart(cart);
    localStorage.setItem('cart', JSON.stringify(cart));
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
        updatedCart = [...cart];
      }
    } else {
      updatedCart = [...cart, { ...product, cartQuantity: 1 }];
    }

    saveCart(updatedCart);
  };

  const removeFromCart = (id: string) => {
    const updatedCart = cart.filter(item => item._id !== id);
    saveCart(updatedCart);
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.cartQuantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.cartQuantity,
    0
  );

  const visibleProducts = products
    .filter(p => (typeFilter === 'all' ? true : p.type === typeFilter))
    .sort((a, b) => {
      const aval = a[sortField], bval = b[sortField];
      if (aval < bval) return sortOrder === 'asc' ? -1 : 1;
      if (aval > bval) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <CustomerNavBar />

      <main className="flex flex-grow p-6 space-x-6 max-w-7xl mx-auto">
        <section className="flex-1">
          <h2 className="text-2xl font-bold text-green-700 mb-2 text-center">Products</h2>

          <div className="flex justify-center mb-6 space-x-6">
            <div>
              <label htmlFor="sortField" className="block text-sm font-medium text-gray-700 text-center">
                Sort by
              </label>
              <select
                id="sortField"
                value={sortField}
                onChange={(e) => setSortField(e.target.value as any)}
                className="mt-1 w-40 rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 px-3 py-2 text-sm bg-white hover:border-green-400"
              >
                <option value="name">Name</option>
                <option value="price">Price</option>
                <option value="quantity">Quantity</option>
              </select>
            </div>

            <div>
              <label htmlFor="sortOrder" className="block text-sm font-medium text-gray-700 text-center">
                Order
              </label>
              <select
                id="sortOrder"
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as any)}
                className="mt-1 w-40 rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 px-3 py-2 text-sm bg-white hover:border-green-400"
              >
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
              </select>
            </div>

            <div>
              <label htmlFor="typeFilter" className="block text-sm font-medium text-gray-700 text-center">
                Type
              </label>
              <select
                id="typeFilter"
                value={typeFilter}
                onChange={(e) => {
                  const v = e.target.value;
                  setTypeFilter(v === 'all' ? 'all' : Number(v) as 1 | 2);
                }}
                className="mt-1 w-40 rounded-md border border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 px-3 py-2 text-sm bg-white hover:border-green-400"
              >
                <option value="all">All</option>
                <option value="2">Poultry</option>
                <option value="1">Crop</option>
              </select>
            </div>
          </div>

          {error && <p className="text-red-500">{error}</p>}
          {visibleProducts.length === 0 && !error ? (
            <p className="text-gray-500 text-center">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProducts.map(product => (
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
                <div className="flex justify-between items-baseline">
                  <p className="text-sm text-gray-600">Total Items: {totalItems}</p>
                  <p className="text-lg font-semibold">Total: ₱{totalPrice.toFixed(2)}</p>
                </div>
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
