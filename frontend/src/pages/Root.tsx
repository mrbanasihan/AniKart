import { useNavigate } from "react-router-dom";
import Footer from "./components/Footer";
import LandingNavBar from "./components/LandingNavBar";

// This component serves as the root page of the application
export default function Root() {
    const navigate = useNavigate();

    return (
        <> 
            <LandingNavBar/>
            <div className="customer-home flex flex-col justify-center items-center h-screen">
                <div className="customer-home-content text-center py-10">
                    <h2 className="text-12xl font-bold text-green-600">AniKart</h2> {/* Main heading */}
                </div>
                <div className="customer-content flex justify-center">
                    {/* Button to navigate to the sign up page */}
                    <button 
                        className="signup bg-green-500 text-white px-6 py-3 rounded-lg shadow-md hover:bg-green-600 transition"
                        onClick={() => navigate('/signup')}> 
                        Get Started
                    </button>
                </div>
            </div>

            <Footer />
        </>
    )
}