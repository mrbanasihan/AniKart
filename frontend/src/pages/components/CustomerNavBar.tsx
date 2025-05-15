const CustomerNavBar = () => {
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

            {/* Right Profile Button */}
            <div>
                <a
                    href="/profile"
                    className="bg-white text-green-600 px-4 py-2 rounded hover:bg-green-100 transition"
                >
                    Profile
                </a>
            </div>
        </header>
    );
};

export default CustomerNavBar;
