import { ChangeEvent, useEffect, useState, FormEvent  } from "react";
import AdminNavBar from "../components/AdminNavBar";

interface User {
    _id: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    password: string;
    usertype: string; // Add usertype property
    profile: string,
}

const AccountManagement = () => {
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [error, setError] = useState<string | null>(null); // Track errors
    const [showModal, setShowModal] = useState(false);

    const [form, setForm] = useState<User>({
        _id: '',
        firstName: '',
        middleName: '',
        lastName: '',
        email: '',
        password: '',
        usertype: '',
        profile: ''
      });

    useEffect(() => {
        // Set currentUserId 
        const storedUser = localStorage.getItem("user");
        if (storedUser) {
            const parsed = JSON.parse(storedUser);
            setCurrentUserId(parsed._id);
        }
    }, []);

    // Fetch users from the server when the component mounts
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://localhost:5000/find-all"); // Fetch users from the server

                // Check if the response is successful
                if (!res.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await res.json();
                setUsers(data); // Set fetched users
            } catch (err: any) {
                console.error("Error fetching users:", err);
                setError("Error fetching users");
            }
        };

        fetchUsers(); // Call the function to fetch users
    }, []); 

    const deleteProduct = async (_id: string) => {
        if (_id === currentUserId) {
            alert("You cannot delete your own account.");
            return;
        }

        try {
            const res = await fetch(`http://localhost:5000/delete/${_id}`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(users),
            })

            if (!res.ok) {
                throw new Error('Failed to delete product');
            }

            const result = await res.json();
            console.log('Product delete:', result);
            window.location.reload();
        } catch (err: any) {
            console.error(err);
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
      };
    
      // This function handles form submission
      const handleSubmit = async (e: FormEvent) => {
        e.preventDefault(); // Prevent the default form submission behavior
    
        try { 
          // Send a POST request to the server with the form data
          const res = await fetch('http://localhost:5000/add-admin', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(form),
          });
    
          const data = await res.json(); // Parse the JSON response
    
          if (res.ok) { // If the response is successful
            setShowModal(false); // Hide modal on successful addition
            setForm({
                _id: '',
                firstName: '',
                middleName: '',
                lastName: '',
                email: '',
                password: '',
                usertype: '',
                profile: ''
            });
            window.location.reload();
          } else { // If there is an error, alert the user
            alert(data.error || 'Error during sign up');
          }
        } catch (error) {
          alert('Error during sign up');
        }
    
        
      };

    return (
        <>
            <AdminNavBar/>
            <h2>User Management</h2> {/* Title of the page */}
            {error && <p className="text-red-500 pt-24">{error}</p>} {/* Display error message if any */}
            {users.length === 0 ? (
                <p>No users found.</p> // If no users, display message
            ) : (
                <div className="app">
                    <div className="flex flex-start items-center justify-between pt-18"> 
                        <div className="flex items-center gap-8">
                            <h1 className="font-bold text-orange-400 text-2xl ">All Users</h1>
                            <p className="text-orange-300 text-xl">{users.length}</p>
                        </div>
                        <div>
                            <button onClick={() => setShowModal(true)}>
                                + Add New Admin
                            </button>
                        </div>
                    </div>
                    
                    <div className="bg-gray-100 rounded-xl mt-8">
                        <div className="wrap p-8 pb-14s">
                            {users.map(user => ( // Map through filtered users and render UserCard for each User
                                <div key={user._id} className="flex items-center justify-between gap-6 p-4 border-b border-gray-300">
                                    <div className="flex flex-column gap-6"> 
                                        <div className="w-15 h-15 rounded-full border-2 border-orange-400 overflow-hidden flex items-center justify-center bg-white">
                                            {user.profile ? (
                                                <img src={user.profile} alt="Profile" className="w-full h-full object-cover" />
                                            ) : (
                                                <span className="text-[#094D48] text-2xl">👤</span>
                                            )}
                                            
                                        </div>
                                        <div>
                                            <h3 className="flex flex-start">{user.firstName} {user.middleName} {user.lastName}</h3>
                                            <p className="flex flex-start">{user.email}</p>
                                        </div>
                                    </div>
                                    
                                    {user._id === currentUserId ? (
                                        <span className="text-gray-400 cursor-not-allowed" title="You cannot delete your own account">
                                        Delete
                                        </span>
                                    ) : (
                                        <span
                                        className="text-yellow-400 cursor-pointer"
                                        onClick={() => deleteProduct(user._id)}
                                        >
                                        Delete
                                        </span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {showModal && (
                <div className="fixed inset-0 backdrop-blur-xs bg-transparent flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md relative">
                        <h2 className="text-xl font-semibold mb-4">Add New Admin</h2>

                        <form onSubmit={handleSubmit}>
                            <input
                                type="text"
                                name="firstName"
                                placeholder="First Name"
                                value={form.firstName}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded mb-4"
                                required
                            />
                            <input
                                type="text"
                                name="middleName"
                                placeholder="Middle Name"
                                value={form.middleName}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded mb-4"
                            />
                            <input
                                type="text"
                                name="lastName"
                                placeholder="Last Name"
                                value={form.lastName}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded mb-4"
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded mb-4"
                                required
                            />
                            <input
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={form.password}
                                onChange={handleChange}
                                className="w-full p-3 border border-gray-300 rounded mb-4"
                                required
                            />
                            <div className="flex flex-column justify-center gap-4 pt-4">
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="px-4 py-2 border rounded text-gray-700 hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-3 py-1 bg-yellow-400 text-white py-2 rounded hover:bg-yellow-500 transition"
                                >
                                    Add Admin
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
                )}
        </>
    );
}

export default AccountManagement;