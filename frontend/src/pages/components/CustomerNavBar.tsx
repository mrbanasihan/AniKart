import { useState } from 'react';
import { useAuth } from '../../ProtectedRoutes';
import { useNavigate } from 'react-router-dom';

const CustomerNavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  const getLinkClass = (path: string) =>
    currentPath === path
      ? 'text-lg font-bold text-[#FFC34C] border-b-2 border-[#FFC34C]'
      : 'text-lg text-white hover:text-[#FFC34C] transition-colors';

  return (
    <nav className="fixed w-full z-20 top-0 left-0">
      <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#094d48] to-[#4B985C]">
        {/* Logo + Title */}
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img
            src="/logo.png"
            alt="AniKart Logo"
            className="w-16 h-16 rounded-full -ml-2 -mt-2"
          />
          <h1 className="text-2xl text-white font-extrabold tracking-wide">
            AniKart
          </h1>
        </div>

        <div className="flex gap-6">
          <a href="/shop" className={getLinkClass('/shop')}>
            Shop
          </a>
          <a href="/my-orders" className={getLinkClass('/my-orders')}>
            Order
          </a>
        </div>

        <div className="relative">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#094D48] bg-white flex items-center justify-center"
          >
            <span className="text-[#094D48] text-lg">👤</span>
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

export default CustomerNavBar;
