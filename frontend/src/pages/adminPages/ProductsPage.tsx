import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminNavBar from '../components/AdminNavBar';
import AddProductButton from '../components/AddProductButton';
import { AdminProductCard } from '../components/AdminProducts';

// Define the Product interface to type the product data
interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  type: number;
  image: string;
}

// Define the ProductsPage component
const ProductsPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null); // Track errors
  const navigate = useNavigate(); // Initialize useNavigate

  // Check user role and redirect if not admin
  useEffect(() => {
    const userRole = localStorage.getItem("userType"); // Get user role from local storage
    if (userRole !== "admin") {
      navigate("/signin"); // Redirect to login if not admin
    }
  }, [navigate]);

  // Fetch products from the server when the component mounts
  useEffect(() => { 
    const fetchProducts = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error('No authentication token found');
        }

        const res = await fetch('http://localhost:5000/products', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
        });
        
        // Check if the response is successful
        if (!res.ok) {
          localStorage.removeItem("token");
          localStorage.removeItem("userType");
          throw new Error('Failed to fetch products');
        }

        const data = await res.json();
        setProducts(data); // Set fetched products
      } catch (err: any) {
        console.error('Error fetching products:', err);
        setError('Error fetching products');
      }
    };

    fetchProducts(); // Call the function to fetch products
  }, []); // Empty dependency array ensures the effect runs once

  return (
    <>
      <AdminNavBar/> {/* Navigation bar component */}
      <AddProductButton/>
      <div className="flex flex-col items-center justify-start min-h-screen pt-24"> {/* Main container with flexbox layout */}
        {error && <p className="text-red-500 pt-24">{error}</p>} {/* Display error message if any */}
        {products.length === 0 ? (
          <p className="text-gray-500">No products found.</p> // If no products, display message
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"> 
            {products.map(product => ( // Map through products and render ProductCard for each product
              <AdminProductCard
                product={product}
                key={product._id}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ProductsPage; // Export the ProductsPage component for use in other parts of the application
