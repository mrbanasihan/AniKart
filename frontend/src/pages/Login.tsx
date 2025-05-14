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
        navigate('/shop'); // Redirect to shop page on successful login
        } catch (error: any) {
        alert('Error logging in: ' + error.message);
        }
    };

    return (
        <form onSubmit={handleSubmit}> {/*Handle form submission*/}
        <h2>Sign In</h2> {/* Form title */}
        {/* Input fields for email and password */}
        <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required /> <br />
        <button type="submit">Sign In</button> {/* Submit button */}
        <p>Don't have an account? <a href="/signup">Sign Up</a></p> {/* Link to sign up page */}
        </form>
    );
};

export default Login;
