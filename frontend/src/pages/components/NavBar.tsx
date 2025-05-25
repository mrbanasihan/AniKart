const NavBar = () => {
    return (
        <nav className="fixed w-full z-20 top-0 start-0">
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#85C559] to-[#4B985C]">
                <div className="flex items-center space-x-3">
                    <img
                        src="/logo.png"
                        alt="AniKart Logo"
                        className="w-10 h-10 rounded-full"
                    />
                    <h1 className="text-2xl text-white font-extrabold tracking-wide">AniKart</h1>
                </div>

            </div>
        </nav>
    );
};

export default NavBar;
