import React from 'react';

// This interface defines the structure of a product object
interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    quantity: number;
    type: number;
    image: string;
}

// This interface defines the props that the ProductCard component will receive
interface ProductCardProps {
    product: Product;
}

// The ProductCard component displays product information
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const {
        name,
        description,
        price,
        quantity,
        type,
        image
    } = product;

    const productType = getProductType(type);

    function getProductType(type: number): string {
        switch(type) {
            case 1:
                return 'Crop';
            case 2:
                return 'Poultry';
            default:
                return 'Other';
        }
    }

    return ( 
        <div className="max-w-sm rounded overflow-hidden shadow-lg border border-gray-200 p-4 rounded-xl">
            <img className="w-full h-48 object-cover rounded" src={image} alt={name} />
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
                <p className="text-gray-600 text-sm mt-1">₱{price}</p>
                <p className="text-gray-500 text-sm mt-2">Description: {description}</p>
                <p className="text-gray-500 text-sm mt-2">Type: {productType}</p> 
                {quantity > 0 ? (
                    <p className="text-green-600 text-sm mt-2">Available Quantity: {quantity}</p>
                ) : (
                    <p className="text-red-600 text-sm mt-2">Out of Stock</p>
                )}
            </div>
        </div>
    );
};