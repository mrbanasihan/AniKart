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

interface ProductCardProps {
    product: Product;
    onAddToCart: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
    const { name, description, price, quantity, type, image } = product;

    const productType = getProductType(type);

    function getProductType(type: number): string {
        switch (type) {
            case 1:
                return 'Crop';
            case 2:
                return 'Poultry';
            default:
                return 'Other';
        }
    }

    return (
        <div className="border rounded-xl shadow-md p-4 flex flex-col bg-white hover:shadow-lg transition">
            <img
                src={image}
                alt={name}
                className="h-48 w-full object-cover rounded"
            />
            <h3 className="mt-3 text-lg font-semibold text-gray-800">{name}</h3>
            <p className="text-gray-600 text-sm flex-grow">{description}</p>
            <p className="text-sm text-gray-500 mt-1">Type: {productType}</p>
            <p className="text-sm text-gray-500 mt-1">Available: {quantity}</p>
            <p className="mt-2 text-green-700 font-bold text-md">₱{price.toFixed(2)}</p>
            <button
                onClick={() => onAddToCart(product)}
                className="mt-4 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
                Add to Cart
            </button>
        </div>
    );
};
