import { useState } from 'react';
import { useLocation } from 'react-router-dom';

const AdminNavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const userImage = ""; // Replace with dynamic user image URL if available
    const location = useLocation(); 
    const currentPath = location.pathname;

    const getLinkClass = (path: string) =>
        currentPath === path
            ? "underline font-bold text-[#FFC34C]"
            : "hover:underline text-[#FFC34C]";

    return (
        <nav className="fixed w-full z-20 top-0 start-0">
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#85C559] to-[#4B985C]">
                <h1 className="text-xl font-semibold" style={{ color: '#094D48' }}>Farm to Table</h1>

                <div className="flex gap-6">
                    <a href="/products" className={getLinkClass("/products")}>Products</a>
                    <a href="/orders" className={getLinkClass("/orders")}>Orders</a>
                    <a href="/accounts" className={getLinkClass("/accounts")}>Accounts</a>
                    <a href="/sales" className={getLinkClass("/sales")}>Sales</a>
                </div>

                <div className="relative">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#094D48] bg-white flex items-center justify-center"
                    >
                        {userImage ? (
                            <img src={userImage} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-[#094D48] text-lg">👤</span>
                        )}
                    </button>

                    {isMenuOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-white shadow-md rounded-md overflow-hidden z-10 border border-gray-200">
                            <a href="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">View Profile</a>
                            <a href="/" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Log out</a>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default AdminNavBar;
