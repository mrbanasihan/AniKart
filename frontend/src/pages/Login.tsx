import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

interface LoginForm {
  email: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });
  const[userType, setUserType] = useState('')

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

      const token = data.token;
      setUserType(data.userType)


      if (data.userId && data.email) {
        localStorage.setItem('user', data.userId);
        localStorage.setItem('email', data.email);
        localStorage.setItem('userType', data.userType);
        localStorage.setItem('token', token);
        console.log('Login: Stored userId and email:', {
          userId: data.userId,
          email: data.email,
        });
      }
      
      if (userType === 'customer') {
          navigate('/shop'); // Redirect to shop page on successful login if customer type
      } else {
          navigate('/products'); // Redirect to products page on successful login if admin type
      } 

    } catch (error: any) {
      alert('Error logging in: ' + error.message);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="w-full bg-green-600 text-white py-4 px-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center space-x-3">
          <img src="/logo.png" alt="AniKart Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-2xl font-extrabold tracking-wide">AniKart</h1>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-col lg:flex-row flex-1">
        {/* Left Side */}
        <div className="flex flex-col justify-center items-center bg-white w-full lg:w-1/2 p-10 text-center">
          <h1 className="text-3xl font-semibold text-green-700 mb-6 leading-snug max-w-md">
            Fresh from our farmers, delivered directly to your door.
          </h1>
          <img
            src="/farmer.png"
            alt="Farmer"
            className="w-full max-w-md rounded-xl shadow-lg"
            loading="lazy"
          />
        </div>

        {/* Right Side (Login Form) */}
        <div className="flex justify-center items-center w-full lg:w-1/2 bg-gray-100 p-8">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg"
          >
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Welcome Back!</h2>
            <p className="mb-8 text-sm text-gray-600">
              Don’t have an account?{' '}
              <span
                className="text-green-600 font-semibold hover:underline cursor-pointer"
                onClick={() => navigate('/signup')}
              >
                Sign up
              </span>
            </p>

            {/* Inputs */}
            {[
              { label: 'Email Address', name: 'email', required: true, type: 'email' },
              { label: 'Password', name: 'password', required: true, type: 'password' },
            ].map(({ label, name, required, type }) => (
              <div className="mb-6 text-left" key={name}>
                <label className="block mb-2 text-sm font-medium text-gray-700">{label}</label>
                <input
                  type={type}
                  name={name}
                  placeholder={`Enter ${label}`}
                  onChange={handleChange}
                  required={required}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition"
                />
              </div>
            ))}

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 shadow-md hover:shadow-lg transition duration-300"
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