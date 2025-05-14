import React from 'react';

// This interface defines the structure of a product object
interface Product {
    _id: string;
    productName: string;
    productDescription: string;
    productPrice: number;
    productQuantity: number;
    productType: number;
    productImage: string;
}

// This interface defines the props that the ProductCard component will receive
interface ProductCardProps {
    product: Product;
}

// The ProductCard component displays product information
export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const {
        productName,
        productDescription,
        productPrice,
        productQuantity,
        productImage
    } = product;

    return ( 
        <div className="max-w-sm rounded overflow-hidden shadow-lg border border-gray-200 p-4 rounded-xl">
            <img className="w-full h-48 object-cover rounded" src={productImage} alt={productName} />
            <div className="mt-4">
                <h3 className="text-lg font-semibold text-gray-800">{productName}</h3>
                <p className="text-gray-600 text-sm mt-1">₱{productPrice}</p>
                <p className="text-gray-500 text-sm mt-2">Description: {productDescription}</p>
                {productQuantity > 0 ? (
                    <p className="text-green-600 text-sm mt-2">Available Quantity: {productQuantity}</p>
                ) : (
                    <p className="text-red-600 text-sm mt-2">Out of Stock</p>
                )}
            </div>
        </div>
    );
};