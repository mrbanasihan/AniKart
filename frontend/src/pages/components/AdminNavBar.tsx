const AdminNavBar = () => {
    return (
        <div className="flex flex-col w-full h-full">
            <div className="flex items-center justify-between p-4 bg-white">
                <h1 className="text-2xl font-bold">Farm to Table</h1>
                <nav className="flex space-x-4 justify-center">
                    <a href="/shop" className="text-green-500 hover:underline">Products</a>
                    <a href="/orders" className="text-green-500 hover:underline">Orders</a>
                    <a href="/accounts" className="text-green-500 hover:underline">Accounts Management</a>
                    <a href="/sales" className="text-green-500 hover:underline">Sales Report</a>
                </nav>
                <div >
                    <a href="/profile" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">Profile</a>
                </div>
            </div>
        </div>
    );
}

export default AdminNavBar;
