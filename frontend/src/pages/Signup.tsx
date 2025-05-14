import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  password: string;
}

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    password: '',
  });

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
      if (res.ok) {
        navigate('/shop');
      } else {
        alert(data.error || 'Error during sign up');
      }
    } catch (error) {
      alert('Error during sign up');
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Header */}
      <header className="bg-green-600 text-white py-4 px-6">
        <div className="flex items-center">
          <img src="/logo.png" alt="AniKart Logo" className="w-8 h-8 mr-2" />
          <h1 className="text-2xl font-bold">AniKart</h1>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Side */}
        <div className="flex flex-col justify-center items-center bg-white w-full lg:w-1/2 p-10 text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-2">AniKart</h1>
          <p className="text-lg text-gray-500">Straight to your door</p>
        </div>

        {/* Right Side (Signup Form) */}
        <div className="flex justify-center items-center w-full lg:w-1/2 bg-gray-50 p-8">
          <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-lg shadow">
            <h2 className="text-2xl font-semibold mb-2">Create an account</h2>
            <p className="mb-4 text-sm text-gray-600">
              Already have an account?{' '}
              <span
                className="text-blue-600 hover:underline cursor-pointer"
                onClick={() => navigate('/signin')}
              >
                Log in
              </span>
            </p>

            {/* First and Last Name */}
            <div className="flex space-x-2 mb-4">
              <div className="w-1/2">
                <label className="block mb-1 text-sm text-gray-700">First Name</label>
                <input
                  className="w-full border p-2 rounded"
                  name="firstName"
                  placeholder="Enter First Name"
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="w-1/2">
                <label className="block mb-1 text-sm text-gray-700">Last Name</label>
                <input
                  className="w-full border p-2 rounded"
                  name="lastName"
                  placeholder="Enter Last Name"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Middle Name */}
            <div className="mb-4">
              <label className="block mb-1 text-sm text-gray-700">Middle Name (optional)</label>
              <input
                className="w-full border p-2 rounded"
                name="middleName"
                placeholder="Enter Middle Name"
                onChange={handleChange}
              />
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="block mb-1 text-sm text-gray-700">Email Address</label>
              <input
                className="w-full border p-2 rounded"
                name="email"
                placeholder="Enter Email Address"
                onChange={handleChange}
                required
              />
            </div>

            {/* Password */}
            <div className="mb-6">
              <label className="block mb-1 text-sm text-gray-700">Password</label>
              <input
                type="password"
                className="w-full border p-2 rounded"
                name="password"
                placeholder="Enter Password"
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition duration-200"
            >
              Sign Up
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;
