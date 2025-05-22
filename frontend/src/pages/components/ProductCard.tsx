import React from 'react';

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

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
    cart: CartItem[]; 
}

// Helper function to determine product type
const getProductType = (type: number): string => {
    return type === 1 ? 'Crop' : type === 2 ? 'Poultry' : 'Other';
};

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, cart }) => {
    const { name, description, price, quantity, type, image } = product;
    const productType = getProductType(type);

    const isDisabled = quantity === 0 || cart.some(item => item._id === product._id && item.cartQuantity >= quantity);

    return (
        <div className="border rounded-xl shadow-md p-4 flex flex-col bg-white hover:shadow-lg transition">
            <img
                src={image}
                alt={name || "Product Image"} // Improved accessibility
                className="h-48 w-full object-cover rounded"
                loading="lazy" // Optimize performance
            />
            <h3 className="mt-3 text-lg font-semibold text-gray-800">{name}</h3>
            <p className="text-gray-600 text-sm flex-grow">{description}</p>
            <p className="text-sm text-gray-500 mt-1">Type: {productType}</p>
            <p className="text-sm text-gray-500 mt-1">Available: {quantity}</p>
            <p className="mt-2 text-green-700 font-bold text-md">₱{price.toFixed(2)}</p>
            <button
                onClick={() => onAddToCart(product)}
                disabled={isDisabled}
                className={`mt-4 py-2 rounded-lg transition ${
                    isDisabled ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 text-white hover:bg-green-700'
                }`}
            >
                {quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
            </button>
        </div>
    );
};
