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
                <div className="fixed inset-0 flex justify-center items-center z-50">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-96">
                        <h2 className="text-lg font-semibold mb-4">Edit Product</h2>

                        <label className="block mb-2 text-sm font-medium">Name:</label>
                        <input
                            type="text"
                            value={editedProduct.name}
                            onChange={(e) => setEditedProduct({ ...editedProduct, name: e.target.value })}
                            className="w-full border px-3 py-1 mb-3"
                        />

                        <label className="block mb-2 text-sm font-medium">Description:</label>
                        <textarea
                            value={editedProduct.description}
                            onChange={(e) => setEditedProduct({ ...editedProduct, description: e.target.value })}
                            className="w-full border px-3 py-1 mb-3"
                        />

                        <label className="block mb-2 text-sm font-medium">Price:</label>
                        <input
                            type="number"
                            value={editedProduct.price}
                            onChange={(e) => setEditedProduct({ ...editedProduct, price: parseFloat(e.target.value) })}
                            className="w-full border px-3 py-1 mb-3"
                        />

                        <label className="block mb-2 text-sm font-medium">Quantity:</label>
                        <input
                            type="number"
                            value={editedProduct.quantity}
                            onChange={(e) => setEditedProduct({ ...editedProduct, quantity: parseInt(e.target.value) })}
                            className="w-full border px-3 py-1 mb-3"
                        />

                        <label className="block mb-2 text-sm font-medium">Type (1 = Crop, 2 = Poultry):</label>
                        <input
                            type="number"
                            value={editedProduct.type}
                            onChange={(e) => setEditedProduct({ ...editedProduct, type: parseInt(e.target.value) })}
                            className="w-full border px-3 py-1 mb-3"
                        />

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setEditModalOpen(false)}
                                className="px-4 py-2 text-sm bg-gray-300 rounded"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => updateProduct(editedProduct._id, editedProduct)}
                                className="px-4 py-2 text-sm bg-green-500 text-white rounded"
                            >
                                Save
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};