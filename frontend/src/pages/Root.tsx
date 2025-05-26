import { useNavigate } from "react-router-dom";
import Footer from "./components/Footer";
import LandingNavBar from "./components/LandingNavBar";

export default function Root() {
  const navigate = useNavigate();

  return (
    <>
      {/* Background image wrapper */}
      <div
        className="fixed inset-0 -z-10 bg-cover bg-center"
        style={{ backgroundImage: "url('/landingpage_finalbg.png')" }}
      />

      <LandingNavBar />

      {/* Content container, placed below navbar */}
      <div className="relative z-10 flex flex-col justify-center items-start h-screen pt-17 px-8">
        <h2 className="text-6xl sm:text-8xl font-extrabold text-green-900 text-stroke mb-4">
          AniKart
        </h2>
        <p className="text-lg sm:text-2xl font-medium text-white drop-shadow-sm mb-8 max-w-xl leading-relaxed">
          <span className="italic ml-10">Fresh from our farmers,</span> <br className="hidden sm:block" />
          <span className="font-semibold ml-5">delivered directly to your door.</span>
        </p>
        <div>
         <button
            className="bg-green-500 text-white text-xl sm:text-2xl px-10 py-5 rounded-xl shadow-lg hover:bg-green-600 transition ml-30"
            onClick={() => navigate("/signup")}
            >
            Get Started
        </button>

        </div>
      </div>

      <Footer />
    </>
  );
}

