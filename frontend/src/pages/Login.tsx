import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }
      navigate('/shop');
    } catch (error: any) {
      alert('Error logging in: ' + error.message);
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

      {/* Main Content */}
      <div className="flex flex-1 flex-col lg:flex-row">
        {/* Left Side: Branding */}
        <div className="flex flex-col justify-center items-center bg-white w-full lg:w-1/2 p-10 text-center">
          <h1 className="text-4xl font-bold text-green-700 mb-2">AniKart</h1>
          <p className="text-lg text-gray-500">Straight to your door</p>
        </div>

        {/* Right Side: Login Form */}
        <div className="flex justify-center items-center w-full lg:w-1/2 bg-gray-50 p-8">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md bg-white p-8 rounded-lg shadow"
          >
            <h2 className="text-2xl font-semibold mb-2">Welcome Back!</h2>
            <p className="mb-4 text-sm text-gray-600">
              Don’t have an account?{' '}
              <span
                className="text-blue-600 hover:underline cursor-pointer"
                onClick={() => navigate('/signup')}
              >
                Sign up
              </span>
            </p>

            <div className="mb-4">
              <label className="block mb-1 text-sm text-gray-700">Email Address</label>
              <input
                type="email"
                name="email"
                className="w-full border p-2 rounded"
                placeholder="Enter Email Address"
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-6">
              <label className="block mb-1 text-sm text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                className="w-full border p-2 rounded"
                placeholder="Enter Password"
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition duration-200"
            >
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
