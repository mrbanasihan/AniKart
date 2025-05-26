import { useNavigate } from 'react-router-dom';

const NavBar = () => {
  const navigate = useNavigate();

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
            className="w-10 h-10 rounded-full"
          />
          <h1 className="text-2xl text-white font-extrabold tracking-wide">
            AniKart
          </h1>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
