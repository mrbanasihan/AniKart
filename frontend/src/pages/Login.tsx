import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

// This interface defines the structure of the login form data
interface LoginForm {
  email: string;
  password: string;
}

// The Login component handles user login
const Login = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState<LoginForm>({ email: '', password: '' });

    // This function handles changes in the input fields
    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    // This function handles form submission
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try { 
        // Send a POST request to the server with the form data
        const res = await fetch('http://localhost:5000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
        });

        const data = await res.json();
        if (!res.ok) {
            throw new Error(data.error || 'Login failed');
        }

        if (data.userType === 'customer') {
            navigate('/shop'); // Redirect to shop page on successful login if customer type
        } else if (data.userType === 'admin') {
            navigate('/products'); // Redirect to products page on successful login if admin type
        } else {
            throw new Error('Unknown user type');
        }

        } catch (error: any) {
        alert('Error logging in: ' + error.message);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded shadow-md w-full max-w-sm"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">Sign In</h2>
                <div className="mb-4">
                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <div className="mb-6">
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
                >
                    Sign In
                </button>
                <p className="mt-4 text-center text-sm">
                    Don't have an account?{' '}
                    <a href="/signup" className="text-blue-500 hover:underline">
                        Sign Up
                    </a>
                </p>
            </form>
        </div>
    );
};

export default Login;
