import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../ProtectedRoutes';

const AdminNavBar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const userImage = ""; // Replace with dynamic user image URL if available
    const location = useLocation(); 
    const currentPath = location.pathname;
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/signin');
    };

    const getLinkClass = (path: string) =>
        currentPath === path
            ? "relative text-lg font-bold text-[#FFC34C] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[2px] after:bg-[#FFC34C]"
            : "relative group text-lg text-white hover:text-[#FFC34C] transition-colors after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:bg-[#FFC34C] after:w-0 group-hover:after:w-full after:transition-all after:duration-300";

    return (
        <nav className="fixed w-full z-20 top-0 start-0">
            <div className="h-[72px] flex items-center justify-between px-6 bg-gradient-to-r from-[#094d48] to-[#4B985C]">
                <div className="flex items-center gap-x-4">
                    <img
                        src="/logo.png"
                        alt="AniKart Logo"
                        className="w-16 h-16 rounded-full"
                    />
                    <h1 className="text-2xl text-white font-extrabold tracking-wide">AniKart</h1>
                </div>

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
                            <a
                                onClick={handleLogout}
                                className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            >
                                Log out
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default AdminNavBar;
