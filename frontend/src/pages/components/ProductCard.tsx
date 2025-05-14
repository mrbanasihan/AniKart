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
        <div className="product-card">
            <img className="product-image" src={productImage} alt={productName} />
            <div className='product-each-info'>
                <div>
                    <h3 className="product-name">{productName}</h3>
                    <p className="product-price"><i className="fas fa-peso-sign" />{productPrice}</p>
                </div>
                <div className="type-qty1">
                    <p className="product-description">Description: {productDescription}</p>
                </div>
                {productQuantity > 0 ? (
                    <div>
                        <p className="product-quantity">Available Quantity: {productQuantity}</p>
                    </div>
                ) : (
                    <p className="product-quantity">Out of Stock</p>
                )}
            </div>
        </div>
    );
};