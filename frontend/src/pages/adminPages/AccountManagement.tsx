import { useEffect, useState } from "react";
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

    return (
        <div>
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
                            <button>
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
        </div>
    );
}

export default AccountManagement;