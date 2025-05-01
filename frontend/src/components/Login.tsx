import { useState, ChangeEvent, FormEvent } from 'react';

interface LoginForm {
  email: string;
  password: string;
}

// Login component
const Login = () => {
  // useState to manage the form input values (initially both empty)
  const [form, setForm] = useState<LoginForm>({ email: '', password: '' });

  // This function runs when the user types into an input field (email or password)
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const name = e.target.name; 
    const value = e.target.value; 

    // To update the field (either email or password)
    setForm({
      ...form, // copy the current form values
      [name]: value, // update the field that changed
    });
  };


  // This function runs when the form is submitted
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // prevent the page from reloading

    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(form),
      });

      // Parse the JSON response from the server
      const data = await res.json();

      // If the response is failed, show an error
      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      alert(data.message);
    } catch (error: any) {
      alert('Error logging in: ' + error.message);
    }
  };

  // Renders the login form
  return (
    <form onSubmit={handleSubmit}>
      <h2>Log In</h2>
      <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Log In</button>
    </form>
  );
};


export default Login;
