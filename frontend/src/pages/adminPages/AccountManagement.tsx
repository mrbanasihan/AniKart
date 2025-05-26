import { ChangeEvent, useEffect, useState, FormEvent } from "react";
import AdminNavBar from "../components/AdminNavBar";

interface User {
    _id: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    email: string;
    userType: string;
    profile: string;
    isSuspended: boolean;
}

const AccountManagement = () => {
    const [currentUserId, setCurrentUserId] = useState<string | null>(null);
    const [users, setUsers] = useState<User[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [suspendError, setSuspendError] = useState<string | null>(null);
    
    const [form, setForm] = useState<Omit<User, '_id'> & { password: string }>({
        firstName: '',
        middleName: '',
        lastName: '',
        email: '',
        password: '',
        userType: 'admin',
        profile: '',
        isSuspended: false
    });

    useEffect(() => {
        const userId = localStorage.getItem("userId");
        if (userId) {
            try {
                setCurrentUserId(userId);
            } catch (err) {
                console.error("Error parsing user data:", err);
            }
        }

        const token = localStorage.getItem("token");
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const res = await fetch("http://localhost:5000/find-all", {
                    headers: {
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                
                if (!res.ok) {
                    throw new Error(`HTTP error! status: ${res.status}`);
                }

                const contentType = res.headers.get("content-type");
                if (!contentType || !contentType.includes("application/json")) {
                    throw new Error("Response is not JSON");
                }

                const data = await res.json();
                setUsers(data);
            } catch (err) {
                console.error("Error fetching users:", err);
                setError(err instanceof Error ? err.message : "Failed to fetch users");
            } finally {
                setLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const deleteUser = async (userId: string) => {
        if (String(userId) === String(currentUserId)) {
            alert("You cannot delete your own account.");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:5000/delete/${userId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
            });

            if (!res.ok) throw new Error('Failed to delete user');
            
            // Update state instead of reloading
            setUsers(prevUsers => prevUsers.filter(user => user._id !== userId));
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Failed to delete user");
        }
    };

    const suspendUser = async (userId: string) => {
        if (String(userId) === String(currentUserId)) {
            alert("You cannot suspend your own account.");
            return;
        }

        try {
            setSuspendError(null);
            const token = localStorage.getItem("token");
            const res = await fetch(`http://localhost:5000/suspend/${userId}`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
            });

            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.message || 'Failed to suspend user');
            }

            const data = await res.json();

            setUsers(prevUsers => 
                prevUsers.map(user => 
                    user._id === userId 
                    ? { ...user, isSuspended: !user.isSuspended } 
                    : user
                )
            );
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : "Failed to suspend user");
        }
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        try {
            const token = localStorage.getItem("token");
            const res = await fetch('http://localhost:5000/add-admin', {
                method: 'POST',
                headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (res.ok) {
                setShowModal(false);
                setForm({
                    firstName: '',
                    middleName: '',
                    lastName: '',
                    email: '',
                    password: '',
                    userType: 'admin',
                    profile: '',
                    isSuspended: false
                });
                window.location.reload();
            } else {
                alert(data.error || 'Error during sign up');
            }
        } catch (error) {
            alert('Error during sign up');
        }
    };

    // Split users into active and suspended
    const activeUsers = users.filter(user => !user.isSuspended);
    const suspendedUsers = users.filter(user => user.isSuspended);

    if (loading) {
        return (
            <div className="pt-20 px-6 pb-12">
                <div className="max-w-6xl mx-auto text-center py-20">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading users...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <AdminNavBar />
            <div className="pt-20 px-6 pb-12">
                <div className="max-w-6xl mx-auto">
                    {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6" role="alert">
                        <p>{error}</p>
                    </div>}

                    {users.length === 0 ? (
                        <div className="bg-white rounded-xl shadow-md p-8 text-center">
                            <p className="text-gray-500 text-lg">No users found.</p>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow-md overflow-hidden">
                            <div className="p-6">
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-semibold text-gray-800">All Users ({users.length})</h2>
                                    <button
                                        onClick={() => setShowModal(true)}
                                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg shadow-md transition-colors flex items-center gap-2"
                                    >
                                       + Add New Admin
                                    </button>
                                </div>
                                {/* Active Users */}
                                {activeUsers.map(user => (
                                    <div key={user._id} className="py-4 flex items-center justify-between hover:bg-gray-50 px-4 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full border-2 border-orange-400 overflow-hidden flex items-center justify-center bg-gray-100">
                                                {user.profile ? (
                                                    <img src={user.profile} alt="Profile" className="w-full h-full object-cover" />
                                                ) : (
                                                    <span className="text-gray-500 text-xl">👤</span>
                                                )}
                                            </div>
                                            <div className="flex flex-col items-start">
                                                <h3 className="font-medium text-gray-900">
                                                    {user.firstName} {user.middleName && `${user.middleName} `}{user.lastName}
                                                </h3>
                                                <p className="text-gray-600 text-sm">{user.email}</p>
                                            </div>
                                            <p className="text-orange-500 text-sm font-semibold">{user.userType}</p>
                                        </div>
                                        {String(user._id) === String(currentUserId) ? (
                                            <span 
                                                className="text-gray-400 px-3 py-1 rounded text-sm cursor-not-allowed"
                                                title="You cannot delete your own account"
                                            >
                                                Current User
                                            </span>
                                        ) : (
                                            <div className="flex flex-row gap-2"> 
                                                <button
                                                    onClick={() => suspendUser(user._id)}
                                                    className={`$${
                                                        user.isSuspended 
                                                        ? "bg-green-500 hover:bg-green-600 text-white" 
                                                        : "bg-red-500 hover:bg-red-600 text-white"
                                                    } px-3 py-1 rounded text-sm transition-colors flex items-center gap-1`}
                                                >
                                                    {user.isSuspended ? "▶ Unsuspend" : "⏸ Suspend"}
                                                </button>
                                                <button
                                                    onClick={() => deleteUser(user._id)}
                                                    className="bg-red-100 text-red-700 hover:bg-red-600 hover:text-white px-3 py-1 rounded text-sm transition-colors flex items-center gap-1 border border-red-300"
                                                >
                                                    🗑 Delete
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                                {/* Suspended Users Section */}
                                {suspendedUsers.length > 0 && (
                                    <div className="mt-10">
                                        <h3 className="text-lg font-bold text-red-600 mb-4">Suspended Customers ({suspendedUsers.length})</h3>
                                        {suspendedUsers.map(user => (
                                            <div key={user._id} className="py-4 flex items-center justify-between hover:bg-gray-50 px-4 transition-colors bg-red-50 rounded">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full border-2 border-red-400 overflow-hidden flex items-center justify-center bg-gray-100">
                                                        {user.profile ? (
                                                            <img src={user.profile} alt="Profile" className="w-full h-full object-cover" />
                                                        ) : (
                                                            <span className="text-gray-500 text-xl">👤</span>
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col items-start">
                                                        <h3 className="font-medium text-gray-900">
                                                            {user.firstName} {user.middleName && `${user.middleName} `}{user.lastName}
                                                        </h3>
                                                        <p className="text-gray-600 text-sm">{user.email}</p>
                                                    </div>
                                                    <p className="text-red-500 text-sm font-semibold">{user.userType}</p>
                                                </div>
                                                <div className="flex flex-row gap-2"> 
                                                    <button
                                                        onClick={() => suspendUser(user._id)}
                                                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors flex items-center gap-1"
                                                    >
                                                        ▶ Unsuspend
                                                    </button>
                                                    <button
                                                        onClick={() => deleteUser(user._id)}
                                                        className="bg-red-100 text-red-700 hover:bg-red-600 hover:text-white px-3 py-1 rounded text-sm transition-colors flex items-center gap-1 border border-red-300"
                                                    >
                                                        🗑 Delete
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <div className="fixed inset-0 backdrop-blur-xs bg-transparent flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
                        <div className="p-6">
                            <div className="flex justify-center items-center mb-4">
                                <h2 className="text-2xl font-bold text-gray-800">Add New Admin</h2>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Middle Name (Optional)</label>
                                    <input
                                        type="text"
                                        name="middleName"
                                        placeholder="Middle Name"
                                        value={form.middleName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Email"
                                        value={form.email}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        placeholder="Password"
                                        value={form.password}
                                        onChange={handleChange}
                                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                                        required
                                    />
                                </div>

                                <div className="flex justify-center gap-3 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowModal(false)}
                                        className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                                    >
                                        Add Admin
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default AccountManagement;