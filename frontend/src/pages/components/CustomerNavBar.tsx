import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CustomerNavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const navigate = useNavigate(); // ✅ Enables navigation

    const handleLogout = () => {
        localStorage.removeItem("user"); // ✅ Remove stored user ID
        localStorage.removeItem("email"); // ✅ Remove stored email
        navigate("/"); // ✅ Redirect to homepage after logout
    };

    const userImage = ""; // Replace with dynamic user image if available

    return (
        <header className="bg-green-600 text-white flex items-center justify-between px-6 py-4 w-full">
            {/* Logo + Title */}
            <div className="flex items-center space-x-3">
                <img
                    src="/logo.png"
                    alt="AniKart Logo"
                    className="h-10 w-10 object-contain"
                />
                <h1 className="text-xl font-bold">AniKart</h1>
            </div>

            {/* Center Navigation Links */}
            <nav className="flex space-x-6 text-lg font-medium">
                <a href="/shop" className="hover:underline">Shop</a>
                <a href="/my-orders" className="hover:underline">Order</a>
            </nav>

            {/* Right Profile Dropdown */}
            <div className="relative">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="w-10 h-10 rounded-full overflow-hidden border-2 border-white bg-white flex items-center justify-center"
                >
                    {userImage ? (
                        <img src={userImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-green-600 text-lg">👤</span>
                    )}
                </button>

                {isMenuOpen && (
                    <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 shadow-md rounded-md overflow-hidden z-10 border border-gray-200">
                        <a href="/profile" className="block px-4 py-2 text-sm hover:bg-gray-100">View Profile</a>
                        <button
                            onClick={handleLogout}
                            className="block px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
                        >
                            Log out
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default CustomerNavBar;
