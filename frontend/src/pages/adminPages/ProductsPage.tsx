import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavBar from '../components/AdminNavBar';
import AddProductButton from '../components/AddProductButton';
import { AdminProductCard } from '../components/AdminProducts';

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  type: number;
  image: string;
}

const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Sorting & filtering state
  const [sortField, setSortField] = useState<'name' | 'price' | 'quantity'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');
  const [filterType, setFilterType] = useState<'all' | 'crop' | 'poultry'>('all');

  const navigate = useNavigate();

  // Redirect non-admins
  useEffect(() => {
    const userRole = localStorage.getItem("userType");
    if (userRole !== "admin") navigate("/signin");
  }, [navigate]);

  // Fetch products whenever sort/filter changes
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) throw new Error('No authentication token');

        // Build type filter query
        let typeQuery = '';
        if (filterType === 'crop') typeQuery = '&type=1';
        else if (filterType === 'poultry') typeQuery = '&type=2';

        const res = await fetch(
          `http://localhost:5000/products?sort=${sortField}&order=${sortOrder}${typeQuery}`,
          {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            },
          }
        );
        if (!res.ok) {
          localStorage.removeItem("token");
          localStorage.removeItem("userType");
          throw new Error('Failed to fetch products');
        }

        const data: Product[] = await res.json();
        setProducts(data);
      } catch (err: any) {
        console.error('Error fetching products:', err);
        setError('Error fetching products');
      }
    };

    fetchProducts();
  }, [sortField, sortOrder, filterType]);

  return (
    <>
      <div className="pt-16"></div>
      <AdminNavBar />
      <AddProductButton />

      {/* --- Sorting Controls --- */}
      <div className="flex flex-wrap items-center gap-4 justify-center mt-4 px-4">
        {/* Sort by */}
        <div>
          <label className="text-sm font-medium text-gray-700 mr-1">Sort by:</label>
          <select
            className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={sortField}
            onChange={e => setSortField(e.target.value as typeof sortField)}
          >
            <option value="name">Name</option>
            <option value="price">Price</option>
            <option value="quantity">Quantity</option>
          </select>
        </div>

        {/* Order */}
        <div>
          <label className="text-sm font-medium text-gray-700 mr-1">Order:</label>
          <select
            className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={sortOrder}
            onChange={e => setSortOrder(e.target.value as typeof sortOrder)}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </div>

        {/* Type filter */}
        <div>
          <label className="text-sm font-medium text-gray-700 mr-1">Type:</label>
          <select
            className="px-3 py-2 rounded-lg border border-gray-300 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            value={filterType}
            onChange={e => setFilterType(e.target.value as typeof filterType)}
          >
            <option value="all">All Types</option>
            <option value="crop">Crop</option>
            <option value="poultry">Poultry</option>
          </select>
        </div>
      </div>



      {/* --- Product Grid --- */}
      <div className="flex flex-col items-center justify-start min-h-screen pt-8 px-4">
        {error && <p className="text-red-500">{error}</p>}

        {products.length === 0 ? (
          <p className="text-gray-500">No products found.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-7xl">
            {products.map(product => (
              <AdminProductCard product={product} key={product._id} />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ProductsPage;
