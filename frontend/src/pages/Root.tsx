import { useNavigate } from "react-router-dom";
import Footer from "./components/Footer";

// This component serves as the root page of the application
export default function Root() {
    const navigate = useNavigate();

    return (
        <> 
            <div className="customer-home">
                <div className="customer-home-content">
                    <h2>Farm to Table</h2> {/* This is the main heading of the page */}
                </div>
                <div className="customer-content">
                    {/* Button to navigate to the sign up page */}
                    <button className="signup" onClick={() => navigate('/signup')}> 
                        Get Started
                    </button>
                </div>
            </div>

            <Footer />
        </>
    )
}