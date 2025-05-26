import { useNavigate } from "react-router-dom";

const LandingNavBar = () => {
  const navigate = useNavigate();

  return (
    <nav className="fixed top-0 left-0 w-full z-30 bg-gradient-to-r from-[#094d48] to-[#4B985C] px-6 py-5 flex items-center justify-between">
      <div className="flex items-center space-x-3 overflow-hidden h-10">
        <img
          src="/logo.png"
          alt="AniKart Logo"
          className="w-16 h-16 -ml-2 -mt-2"
        />
        <h1 className="text-2xl text-white font-extrabold tracking-wide">
          AniKart
        </h1>
      </div>
      <div className="flex flex-row gap-4">
        <button
          className="text-white font-semibold hover:underline"
          onClick={() => navigate("/signup")}
        >
          Sign Up
        </button>
        <button
          className="text-white font-semibold hover:underline"
          onClick={() => navigate("/signin")}
        >
          Log In
        </button>
      </div>
    </nav>
  );
};

export default LandingNavBar;

