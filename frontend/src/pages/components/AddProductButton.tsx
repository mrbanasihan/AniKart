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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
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
            const res = await fetch('http://localhost:5000/products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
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
                <div className="fixed inset-0 flex items-center justify-center z-30 pointer-events-none">
                    <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative pointer-events-auto">
                        <h2 className="text-xl font-bold mb-4 text-[#094D48]">Add New Product</h2>
                        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

                        <input
                            type="text"
                            name="productName"
                            placeholder="Product Name"
                            value={formData.productName}
                            onChange={handleChange}
                            className="w-full mb-2 p-2 border rounded"
                            required
                        />
                        <textarea
                            name="productDescription"
                            placeholder="Product Description"
                            value={formData.productDescription}
                            onChange={handleChange}
                            className="w-full mb-2 p-2 border rounded"
                        />
                        <input
                            type="number"
                            name="productPrice"
                            placeholder="Price"
                            value={formData.productPrice}
                            onChange={handleChange}
                            className="w-full mb-2 p-2 border rounded"
                            required
                        />
                        <input
                            type="number"
                            name="productQuantity"
                            placeholder="Quantity"
                            value={formData.productQuantity}
                            onChange={handleChange}
                            className="w-full mb-2 p-2 border rounded"
                            required
                        />
                        <input
                            type="number"
                            name="productType"
                            placeholder="Product Type (1 = Crop, 2 = Poultry)"
                            value={formData.productType}
                            onChange={handleChange}
                            className="w-full mb-2 p-2 border rounded"
                            required
                        />
                        <input
                            type="text"
                            name="productImage"
                            placeholder="Image URL"
                            value={formData.productImage}
                            onChange={handleChange}
                            className="w-full mb-4 p-2 border rounded"
                        />

                        <div className="flex justify-end gap-4">
                        <button
                            onClick={() => setIsModalOpen(false)}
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