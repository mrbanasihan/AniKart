import React, { useState } from 'react';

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
export const AdminProductCard: React.FC<ProductCardProps> = ({ product }) => {
    const [editedProduct, setEditedProduct] = useState<Product>({ ...product });
    const [isEditModalOpen, setEditModalOpen] = useState(false);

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

    const updateProduct = async (_id: string, update: Product) => {
        if (!_id) {
            console.error("Product ID is missing!");
            return;
        }

        try {
            const res = await fetch(`http://localhost:5000/products/${_id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(update),
            })

            

            if (!res.ok) {
                throw new Error('Failed to update product');
            }

            const result = await res.json();
            console.log('Product updated:', result);
            setEditModalOpen(false);
            window.location.reload();
        } catch (err: any) {
            console.error(err);
        }
    };

    const deleteProduct = async (_id: string) => {
        try {
            const res = await fetch(`http://localhost:5000/products/${_id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(product),
            })

            if (!res.ok) {
                throw new Error('Failed to delete product');
            }

            const result = await res.json();
            console.log('Product delete:', result);
            window.location.reload();
        } catch (err: any) {
            console.error(err);
        }
    };

    return ( 
        <>
            <div className="max-w-sm rounded overflow-hidden shadow-lg border border-gray-200 p-4 rounded-xl">
                <img className="w-full h-48 object-cover rounded" src={image} alt={name} />
                <div className="mt-4">
                    <div className="p-4">
                        <div className="flex justify-between items-start">
                            <h3 className="text-lg font-semibold text-gray-800 truncate">{product.name}</h3>
                            <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                {productType}
                            </span>
                        </div>
                    </div>
                    <p className="text-gray-700 text-xl mt-1">₱{price}</p>
                    <p className="text-gray-500 text-sm mt-2">{description}</p>
                    {quantity > 0 ? (
                        <p className="text-green-600 text-sm mt-2">{quantity} in stock</p>
                    ) : (
                        <p className="text-red-600 text-sm mt-2">Out of Stock</p>
                    )}
                </div>
                <div className="flex justify-center items-center gap-4 mt-5">
                    <img
                        src="/edit.png"
                        alt="Update"
                        onClick={() => setEditModalOpen(true)}
                        className="w-6 h-6 cursor-pointer hover:opacity-75"
                        title="Update"
                    />

                    <img
                        src="/delete.png"
                        alt="Delete"
                        onClick={() => deleteProduct(product._id)}
                        className="w-6 h-6 cursor-pointer hover:opacity-75"
                        title="Delete"
                    />
                </div>
            </div>
            {isEditModalOpen && (
                <div className="fixed inset-0 backdrop-blur-xs bg-transparent flex items-center justify-center z-30">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative pointer-events-auto">
                        <h2 className="text-xl font-bold mb-4 text-[#094D48]">Edit Product</h2>

                        <div className="relative mb-4">
                            <input
                                type="text"
                                id="productName"
                                value={editedProduct.name}
                                onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                placeholder="Product Name"
                                required
                            />
                            <label
                                htmlFor="productName"
                                className="absolute left-26 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Name
                            </label>
                        </div>
                        <div className="relative mb-4">
                            <textarea
                                id="productDescription"
                                value={editedProduct.description}
                                onChange={(e) => setEditedProduct({ ...editedProduct, description: e.target.value })}
                                className="peer w-full p-2 pt-5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-yellow-500 placeholder-transparent"
                                placeholder="Product Description"
                                rows={4}
                            />
                            <label
                                htmlFor="productDescription"
                                className="absolute left-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-3 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-1 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Description
                            </label>
                        </div>
                        <div className="relative mb-4">
                            <select
                                id="productType"
                                name="productType"
                                value={editedProduct.type}
                                onChange={(e) => setEditedProduct({ ...editedProduct, type: parseInt(e.target.value) })}
                                className="peer w-full p-2 pt-5 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500 appearance-none bg-white"
                                required
                            >
                                <option value="" disabled hidden></option>
                                <option value="1">Crop</option>
                                <option value="2">Poultry</option>
                            </select>
                            <label
                                htmlFor="productType"
                                className="absolute left-6 text-gray-500 text-sm transition-all
                                peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400
                                peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Type
                            </label>
                        </div>
                        <div className="relative mb-4">
                            <input
                                id="productPrice"
                                type="number"
                                placeholder="Price"
                                value={editedProduct.price}
                                onChange={(e) => setEditedProduct({ ...editedProduct, price: parseFloat(e.target.value) })}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                required
                            />
                            <label
                                htmlFor="productPrice"
                                className="absolute left-26 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Price
                            </label>
                        </div>

                        <div className="relative mb-4">
                            <input
                                id="productQuantity"
                                type="number"
                                placeholder="Quantity"
                                value={editedProduct.quantity}
                                onChange={(e) => setEditedProduct({ ...editedProduct, quantity: parseInt(e.target.value) })}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                required
                            />
                            <label
                                htmlFor="productQuantity"
                                className="absolute left-26 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Quantity
                            </label>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => setEditModalOpen(false)}
                                className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => updateProduct(editedProduct._id, editedProduct)}
                                className="px-4 py-2 bg-[#4B985C] text-white rounded hover:bg-[#3e7d4d]"
                            >
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};