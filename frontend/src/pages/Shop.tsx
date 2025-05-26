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

  const [sortField, setSortField] = useState<"name" | "type" | "price" | "quantity">("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [typeFilter, setTypeFilter] = useState<"all" | 1 | 2>("all");

  // Check user role and redirect if not customer
  useEffect(() => {
    const userRole = localStorage.getItem("userType"); // Get user role from local storage
    if (userRole !== "customer") {
      navigate("/signin"); // Redirect to login if not admin
    }
  }, [navigate]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await fetch('http://localhost:5000/products', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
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

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user && user !== "admin") {
      navigate("/signin");
    }
  }, [navigate]);

  const saveCart = (updated: CartItem[]) => {
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
    console.log("Cart items:", updated.map(item => ({
      _id: item._id,
      name: item.name,
      price: item.price,
      image: item.image,
      cartQuantity: item.cartQuantity
    })));
  };

  const addToCart = async (product: Product) => {
    if (product.quantity < 1) {
      alert('This product is out of stock.');
      return;
    }

    const idx = cart.findIndex(item => item._id === product._id);
    let updatedCart: CartItem[];

    if (idx !== -1) {
      const existing = cart[idx];
      if (existing.cartQuantity < product.quantity) {
        updatedCart = cart.map((item, i) =>
          i === idx ? { ...item, cartQuantity: item.cartQuantity + 1 } : item
        );
      } else {
        alert('Maximum quantity reached for this product.');
        return;
      }
    } else {
      updatedCart = [...cart, { ...product, cartQuantity: 1 }];
    }

    saveCart(updatedCart);

    // Persist to backend
    const userId = localStorage.getItem('user');
    try {
      const token = localStorage.getItem("token");
      const res = await fetch('http://localhost:5000/add-item', {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          productId: product._id,
          quantity: 1,
          name: product.name,
          price: product.price
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      console.log(data.message);
    } catch (err) {
      console.error('Error adding item to cart:', err);
    }
  };

  const incrementQuantity = (id: string) => {
    const updatedCart = cart.map(item => {
      if (item._id === id && item.cartQuantity < item.quantity) {
        return { ...item, cartQuantity: item.cartQuantity + 1 };
      }
      return item;
    });
    saveCart(updatedCart);
  };

  const decrementQuantity = (id: string) => {
    const updatedCart = cart.map(item => {
      if (item._id === id) {
        if (item.cartQuantity <= 1) {
          return null; // Return null to remove the item
        }
        return { ...item, cartQuantity: item.cartQuantity - 1 };
      }
      return item;
    }).filter(item => item !== null) as CartItem[]; // Filter out null items and type assert as CartItem[]
    saveCart(updatedCart);
  };

  const removeFromCart = (id: string) => {
    saveCart(cart.filter(item => item._id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.cartQuantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.cartQuantity, 0);

  // Filter by type
  const filtered = products.filter(p =>
    typeFilter === 'all' ? true : p.type === typeFilter
  );

  // Sort after filtering
  const visibleProducts = [...filtered].sort((a, b) => {
    const A = a[sortField];
    const B = b[sortField];
    if (typeof A === 'number' && typeof B === 'number') {
      return sortOrder === 'asc' ? A - B : B - A;
    }
    return sortOrder === 'asc'
      ? String(A).localeCompare(String(B))
      : String(B).localeCompare(String(A));
  });

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 pt-16">
      <CustomerNavBar />

      <main className="flex flex-grow p-6 space-x-6 max-w-7xl mx-auto">
        {/* Product Grid */}
        <section className="flex-1">
          <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
            <h2 className="text-2xl font-bold text-green-700">Products</h2>
            <div className="flex flex-wrap items-center gap-3">
              {/* Sort Field */}
              <div>
                <label className="text-sm font-medium text-gray-700 mr-1">Sort by:</label>
                <select
                  value={sortField}
                  onChange={e => setSortField(e.target.value as any)}
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="name">Name</option>
                  <option value="price">Price</option>
                  <option value="quantity">Quantity</option>
                </select>
              </div>

              {/* Sort Order */}
              <div>
                <label className="text-sm font-medium text-gray-700 mr-1">Order:</label>
                <select
                  value={sortOrder}
                  onChange={e => setSortOrder(e.target.value as any)}
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="asc">Ascending</option>
                  <option value="desc">Descending</option>
                </select>
              </div>

              {/* Type Filter */}
              <div>
                <label className="text-sm font-medium text-gray-700 mr-1">Type:</label>
                <select
                  value={typeFilter}
                  onChange={e => {
                    const v = e.target.value;
                    setTypeFilter(v === 'all' ? 'all' : Number(v) as 1 | 2);
                  }}
                  className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="all">All Types</option>
                  <option value="1">Crop</option>
                  <option value="2">Poultry</option>
                </select>
              </div>
            </div>
          </div>

          {error && <p className="text-red-500">{error}</p>}
          {visibleProducts.length === 0 && !error ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProducts.map(product => (
                <ProductCard
                  key={product._id}
                  product={product}
                  cart={cart}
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
                  <li key={item._id} className="py-2 flex items-center gap-3">
                    {/* Item Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 object-cover rounded shadow border"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold truncate">{item.name}</p>
                      <div className="text-sm text-gray-600 flex items-center gap-2 mt-1">
                        <button
                          onClick={() => decrementQuantity(item._id)}
                          className="w-0.3 h-2 text-lg flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 font-bold border border-gray-300 transition"
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span className="font-bold text-lg px-2">{item.cartQuantity}</span>
                        <span className="text-xs text-gray-500 ml-1">/ {item.quantity}</span>
                        <button
                          onClick={() => incrementQuantity(item._id)}
                          className="w-0.3 h-2 text-lg flex items-center justify-center bg-gray-200 rounded-full hover:bg-gray-300 font-bold border border-gray-300 transition"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">
                        Total: ₱{(item.price * item.cartQuantity).toFixed(2)}
                      </p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item._id)}
                      className="text-red-500 text-[10px] font-bold ml-1 hover:text-red-700 transition px-0.5 py-0.5 rounded"
                      aria-label="Remove from cart"
                    >
                      &times;
                    </button>
                  </li>
                ))}
              </ul>
              <div className="border-t pt-3 mt-3 space-y-1">
                <p className="text-sm text-gray-600 text-right">
                  Total Items: {totalItems}
                </p>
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