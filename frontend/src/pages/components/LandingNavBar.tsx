import { useNavigate } from "react-router-dom";

const LandingNavBar = () => {
    const navigate = useNavigate();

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
                <div className="flex flex-row gap-2">
                    <button onClick={() => navigate('/signup')}>
                        Sign Up
                    </button>
                    <button onClick={() => navigate('/signin')}>
                        Log In
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default LandingNavBar;

import { useNavigate } from "react-router-dom";

const LandingNavBar = () => {
    const navigate = useNavigate();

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
                <div className="flex flex-row gap-2">
                    <button onClick={() => navigate('/signup')}>
                        Sign Up
                    </button>
                    <button onClick={() => navigate('/signin')}>
                        Log In
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default LandingNavBar;