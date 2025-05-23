import { useState } from 'react';

interface Product {
    productName: string;
    productDescription: string;
    productPrice: number | '';
    productQuantity: number | '';
    productType: number | '';
    productImage: string;
}

const AddProductButton = () => {
    const [focused, setFocused] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState<Product>({
        productName: '',
        productDescription: '',
        productPrice: '', 
        productQuantity: '',
        productType: '',
        productImage: ''
    });
    const [error, setError] = useState<string | null>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleAddProduct = async () => {
        setError(null);

        const productToAdd = {
            name: formData.productName,
            description: formData.productDescription,
            type: Number(formData.productType),
            price: Number(formData.productPrice),
            quantity: Number(formData.productQuantity),
            image: formData.productImage
        }
    

        try {
            const token = localStorage.getItem("token");
            const res = await fetch('http://localhost:5000/products', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(productToAdd),
            })

            if (!res.ok) {
                throw new Error('Failed to add product');
            }

            const result = await res.json();
            console.log('Product added:', result);

            setFormData({
                productName: '',
                productDescription: '',
                productPrice: '',
                productQuantity: '',
                productType: '',
                productImage: ''
            })
            setIsModalOpen(false);

            window.location.reload();
        } catch (err: any) {
            console.error(err);
            setError('Error adding product. Please try again.');
        }
      };

    return (
        <>
            <div
                className="fixed bottom-6 right-6 bg-[#4B985C] hover:bg-[#3e7d4d] text-white px-4 py-2 rounded-full shadow-lg cursor-pointer"
                onClick={() => setIsModalOpen(true)}
            >
                + Add Product
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 backdrop-blur-xs bg-transparent flex items-center justify-center z-30">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative pointer-events-auto">
                        <h2 className="text-xl font-bold mb-4 text-[#094D48]">Add New Product</h2>
                        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

                        <div className="relative mb-4">
                            <input
                                type="text"
                                id="newProductName"
                                name="productName"
                                value={formData.productName}
                                onChange={handleChange}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                placeholder="Product Name"
                                required
                            />
                            <label
                                htmlFor="newProductName"
                                className="absolute left-27 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Name
                            </label>
                        </div>

                        <div className="relative mb-4">
                            <textarea
                                id="newProductDescription"
                                name="productDescription"
                                value={formData.productDescription}
                                onChange={handleChange}
                                className="peer w-full p-2 pt-5 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-yellow-500 placeholder-transparent"
                                placeholder="Product Description"
                                rows={4}
                            />
                            <label
                                htmlFor="newProductDescription"
                                className="absolute left-2 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Description
                            </label>
                        </div>

                        <div className="relative mb-4 ml-25 mr-25">
                            {formData.productType && (
                                <label
                                    htmlFor="newProductType"
                                    className="absolute left-3 top-0 text-sm text-green-600 bg-white px-1 z-10"
                                >
                                    Type
                                </label>
                            )}
                            <select
                                id="newProductType"
                                name="productType"
                                value={formData.productType}
                                onChange={handleChange}
                                onFocus={() => setFocused(true)}
                                onBlur={() => setFocused(false)}
                                className="peer w-full p-3 pt-4 border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-yellow-500 appearance-none bg-white"
                                required
                            >
                                <option value="" disabled hidden>Select Type</option>
                                <option value="1">Crop</option>
                                <option value="2">Poultry</option>
                            </select>
                            {focused && !formData.productType && (
                                <label
                                    htmlFor="newProductType"
                                    className="absolute left-3 top-0 text-sm text-green-600 bg-white px-1 z-10"
                                >
                                    Type
                                </label>
                            )}
                        </div>

                        <div className="relative mb-4">
                            <input
                                id="newProductPrice"
                                type="number"
                                name="productPrice"
                                value={formData.productPrice}
                                onChange={handleChange}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                placeholder="Price"
                                required
                            />
                            <label
                                htmlFor="newProductPrice"
                                className="absolute left-27 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Price
                            </label>
                        </div>

                        <div className="relative mb-4">
                            <input
                                id="newProductQuantity"
                                type="number"
                                name="productQuantity"
                                value={formData.productQuantity}
                                onChange={handleChange}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                placeholder="Quantity"
                                required
                            />
                            <label
                                htmlFor="newProductQuantity"
                                className="absolute left-27 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Quantity
                            </label>
                        </div>

                        <div className="relative mb-6">
                            <input
                                id="newProductImage"
                                type="text"
                                name="productImage"
                                value={formData.productImage}
                                onChange={handleChange}
                                className="peer w-full p-2 border border-gray-300 rounded placeholder-transparent focus:outline-none focus:ring-1 focus:ring-yellow-500"
                                placeholder="Image URL"
                            />
                            <label
                                htmlFor="newProductImage"
                                className="absolute left-27 text-gray-500 text-sm transition-all peer-placeholder-shown:top-2.5 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-0 peer-focus:text-sm peer-focus:text-green-600 bg-white px-1"
                            >
                                Image URL
                            </label>
                        </div>

                        <div className="flex justify-center gap-4">
                            <button
                                onClick={() => {
                                    setFormData({
                                        productName: '',
                                        productDescription: '',
                                        productPrice: '',
                                        productQuantity: '',
                                        productType: '',
                                        productImage: ''
                                    });
                                    setIsModalOpen(false);
                                }}
                                className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAddProduct}
                                className="px-4 py-2 bg-[#4B985C] text-white rounded hover:bg-[#3e7d4d]"
                            >
                                Add Product
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default AddProductButton;