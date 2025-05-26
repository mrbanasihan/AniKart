const NavBar = () => {
    return (
        <nav className="fixed w-full z-20 top-0 start-0">
            <div className="flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#094d48] to-[#4B985C]">
                <div className="flex items-center space-x-3 overflow-hidden h-10">
                    <img
                        src="/logo.png"
                        alt="AniKart Logo"
                        className="w-16 h-16 -ml-2 -mt-2"
                    />
                    <h1 className="text-2xl text-white font-extrabold tracking-wide">AniKart</h1>
                </div>
            </div>
        </nav>
    );
};


export default NavBar;
