import { useEffect, useState } from 'react';

interface Product {
  _id: string;
  name: string;
  description: string;
  quantity: number;
  type: number;
}

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]); // State to hold the list of products
  const [error, setError] = useState<string | null>(null); // State to hold any fetch error message

  // Fetch product data 
  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => {
        // If response is not OK, throw an error
        if (!res.ok) throw new Error('Failed to fetch products');
        return res.json();
      })
      .then(setProducts) // Update state with product data
      .catch(() => setError('Error fetching products')); // Handle fetch error
  }, []);

  return (
    <div>
      <h2>Product List</h2>

      {/* Display error if there is one */}
      {error ? (
        <p>{error}</p>
      ) : products.length === 0 ? (
        // If no products are available
        <p>No products found.</p>
      ) : (
        // Render list of products
        <ul>
          {products.map(({ _id, name, description, quantity }) => (
            <li key={_id}>
              <strong>{name}</strong> — {description} — {quantity} units
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ProductList;
