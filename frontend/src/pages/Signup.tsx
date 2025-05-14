import { useState, ChangeEvent, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';

// This interface defines the structure of the form data
interface FormData {
  firstName: string;
  middleName?: string;
  lastName: string;
  email: string;
  password: string;
}

// The Signup component handles user registration
const Signup = () => {
  const navigate = useNavigate(); // Hook to programmatically navigate between routes

  // State to manage form data
  // The useState hook initializes the form state with empty strings
  const [form, setForm] = useState<FormData>({
    firstName: '',
    middleName: '',
    lastName: '',
    email: '',
    password: '',
  });

  // This function handles changes in the input fields
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // This function handles form submission
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault(); // Prevent the default form submission behavior

    try { 
      // Send a POST request to the server with the form data
      const res = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await res.json(); // Parse the JSON response

      if (res.ok) { // If the response is successful, navigate to the shop page
        navigate('/shop'); 
      } else { // If there is an error, alert the user
        alert(data.error || 'Error during sign up');
      }
    } catch (error) {
      alert('Error during sign up');
    }

    
  };

  return ( // Render the signup form
    <form onSubmit={handleSubmit}> {/*Handle form submission*/}
      <h2>Create an Account</h2> {/* Form title */}
      {/* Input fields for user information */}
      <input name="firstName" placeholder="First Name" onChange={handleChange} required /> 
      <input name="middleName" placeholder="Middle Name (optional)" onChange={handleChange} /> 
      <input name="lastName" placeholder="Last Name" onChange={handleChange} required /> <br />
      <input name="email" placeholder="Email Address" onChange={handleChange} required /> 
      <input type="password" name="password" placeholder="Password" onChange={handleChange} required /> <br />
      <button type="submit">Sign Up</button> <br /> {/* Submit button */}
      {/* Button to navigate to the sign-in page */}
      <p>Already have an account?</p>
      <button type="button" onClick={() => navigate('/signin')}>Sign In</button> {/* Sign In button */}
    </form>
  );
};

export default Signup; // Export the Signup component for use in other parts of the application
