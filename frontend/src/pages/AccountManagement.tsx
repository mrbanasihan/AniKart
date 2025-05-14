import { useEffect, useState } from "react";

interface User {
    _id: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    password: string;
    usertype: string; // Add usertype property
}

const AccountManagement = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [error, setError] = useState<string | null>(null); // Track errors

    // Fetch users from the server when the component mounts
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch("http://localhost:5000/users"); // Fetch users from the server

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

    return (
        <div>
            <h2>User Management</h2> {/* Title of the page */}
            {error && <p>{error}</p>} {/* Display error message if any */}
            {users.length === 0 ? (
                <p>No users found.</p> // If no users, display message
            ) : (
                <div className="app">
                    <div className='product-cart-cont'>
                        <div className="product-list">
                            {users.map(user => ( // Map through filtered users and render UserCard for each user
                                <div key={user._id} className="user-card">
                                    <h3>{user.firstName} {user.middleName} {user.lastName}</h3>
                                    <p>Email: {user.email}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default AccountManagement;