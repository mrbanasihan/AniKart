import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../ProtectedRoutes';
import NavBar from './components/NavBar';

interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  password: string;
}

const Signup = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [form, setForm] = useState<FormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!data.token || !data.userType || !data.userId || !data.email) {
        throw new Error('Invalid server response');
      }

      login(data.token, data.userType, data.userId, data.email);
      navigate('/shop', { replace: true });
    } catch (error: any) {
      alert(error.message + '. Error during sign up');
    }
  };

  return (
    <>
      <NavBar />

      {/* Background image */}
      <div
        className="fixed inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/landingpage_bg.png')" }}
      />

      {/* Blurred green overlay */}
      <div className="fixed inset-0 -z-10 bg-green-500/30 backdrop-blur-md" />

      {/* Main container */}
      <div className="min-h-screen flex flex-col pt-8 relative z-0">
        <div className="flex flex-col lg:flex-row flex-1 pt-16">
          {/* Left Side */}
          <div className="flex flex-col justify-center items-center bg-white w-full lg:w-1/2 p-16 text-center pt-15">
            <h1 className="text-3xl font-semibold text-green-700 mb-6 leading-snug max-w-lg">
              Fresh from our farmers, delivered directly to your door.
            </h1>
            <img
              src="/farmer.png"
              alt="Farmer"
              className="w-full max-w-lg rounded-xl shadow-lg"
              loading="lazy"
            />
          </div>

          {/* Right Side (Signup Form) */}
          <div className="flex justify-center items-center w-full lg:w-1/2 bg-gray-100 p-12 pt-20">
            <form
              onSubmit={handleSubmit}
              className="w-full max-w-lg bg-white p-12 rounded-2xl shadow-lg"
            >
              <h2 className="text-3xl font-bold mb-4 text-gray-800">Create an account</h2>
              <p className="mb-8 text-sm text-gray-600">
                Already have an account?{' '}
                <span
                  className="text-green-600 font-semibold hover:underline cursor-pointer"
                  onClick={() => navigate('/signin')}
                >
                  Log in
                </span>
              </p>

              {/* First Name */}
              <div className="flex justify-center items-center">
                <div className="mb-6 text-center w-full">
                  <label className="block mb-2 text-sm font-medium text-gray-700">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    placeholder="Enter First Name"
                    onChange={handleChange}
                    required
                    className="w-full max-w-md mx-auto p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Middle Name */}
              <div className="flex justify-center items-center">
                <div className="mb-6 text-center w-full">
                  <label className="block mb-2 text-sm font-medium text-gray-700">Middle Name</label>
                  <input
                    type="text"
                    name="middleName"
                    placeholder="Enter Middle Name"
                    onChange={handleChange}
                    className="w-full max-w-md mx-auto p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Last Name */}
              <div className="flex justify-center items-center">
                <div className="mb-6 text-center w-full">
                  <label className="block mb-2 text-sm font-medium text-gray-700">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    placeholder="Enter Last Name"
                    onChange={handleChange}
                    required
                    className="w-full max-w-md mx-auto p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div className="flex justify-center items-center">
                <div className="mb-6 text-center w-full">
                  <label className="block mb-2 text-sm font-medium text-gray-700">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter Email Address"
                    onChange={handleChange}
                    required
                    className="w-full max-w-md mx-auto p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                  />
                </div>
              </div>

              {/* Password with Show/Hide */}
              <div className="flex justify-center items-center">
                <div className="mb-6 text-center w-full">
                  <label className="block mb-2 text-sm font-medium text-gray-700">Password</label>
                  <div className="relative w-full max-w-md mx-auto">
                    <input
                      id="signup-password"
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter Password"
                      onChange={handleChange}
                      required
                      className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-600 text-sm flex items-center focus:outline-none"
                      tabIndex={-1}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? (
                        // Eye-off SVG
                        <svg className="shrink-0 size-5" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M17.94 17.94A10.43 10.43 0 0 1 12 19c-7 0-10-7-10-7a16.88 16.88 0 0 1 5.06-6.88" />
                          <path d="M1 1l22 22" />
                          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        </svg>
                      ) : (
                        // Eye SVG
                        <svg className="shrink-0 size-5" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s3-7 11-7 11 7 11 7-3 7-11 7-11-7-11-7Z" />
                          <circle cx="12" cy="12" r="3" />
                        </svg>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 shadow-md hover:shadow-lg transition duration-300"
              >
                Sign Up
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;
