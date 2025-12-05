import React, { useState, useEffect } from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import Header from '../../users/components/Header';
import { getAllBooksAdminAPI } from '../../services/allAPI';
import { getAllUsersAdminAPI } from '../../services/allAPI';

function AdminBooks() {
    const [activeTab, setActiveTab] = useState("books");
    const [token, setToken] = useState('');

    // State to hold actual data from the backend
    const [booksData, setBooksData] = useState([]);
    const [usersData, setUsersData] = useState([]);

    // --- API Handlers ---

    const handleGetAllBooksAdmin = async () => {
        const currentToken = sessionStorage.getItem("token");

        const cleanToken = currentToken ? currentToken.replace(/"/g, "") : null;

        if (!cleanToken) {
            console.error("No token found. Login first.");
            return;
        }

        const reqHeader = {
            Authorization: `Bearer ${cleanToken}`
        };

        try {
            const response = await getAllBooksAdminAPI(reqHeader);

            if (response.status == 200) {
                setBooksData(response.data);
                console.log("Admin Books Loaded:", response.data);
            } else {
                 console.error(`Failed to fetch admin books: Status ${response.status}`);
            }
        } catch (error) {
            console.error("Failed to fetch admin books:", error);
        }
    };

    const handleGetAllUsersAdmin = async () => {
        const currentToken = sessionStorage.getItem("token");
        const cleanToken = currentToken ? currentToken.replace(/"/g, "") : null;

        if (!cleanToken) {
            console.error("No token found. Login first.");
            return;
        }

        const reqHeader = {
            Authorization: `Bearer ${cleanToken}`
        };
        
        try {
            // Assuming getAllUsersAdminAPI returns an Axios-like response object { status, data }
            const response = await getAllUsersAdminAPI(reqHeader);
            
            // FIX: Check status and use response.data
            if (response.status == 200) {
                setUsersData(response.data);
                console.log("Admin Users Loaded:", response.data);
            } else {
                 console.error(`Failed to fetch admin users: Status ${response.status}`);
            }
        } catch (error) {
            console.error("Failed to fetch admin users:", error);
        }
    };

    // --- useEffect Hook ---

    useEffect(() => {
        const fetchedToken = sessionStorage.getItem('token');
        setToken(fetchedToken);
        if (fetchedToken) {
            handleGetAllBooksAdmin();
            handleGetAllUsersAdmin();
        }
    }, []);

    // **Dummy 'users' array removed here**

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />
            <AdminHeader />

            <div className="flex flex-1">
                <div className="w-64 bg-blue-100 shadow-md">
                    <AdminSidebar />
                </div>

                <div className="flex-1 p-10">
                    <h1 className="text-2xl font-semibold text-center mb-6">Admin Dashboard</h1>

                    <div className="flex justify-center gap-4 mb-8">
                        <button
                            onClick={() => setActiveTab("books")}
                            className={`px-5 py-2 border rounded ${
                                activeTab === "books"
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-gray-700 border-gray-300"
                            }`}
                        >
                            Book List ({booksData.length})
                        </button>

                        <button
                            onClick={() => setActiveTab("users")}
                            className={`px-5 py-2 border rounded ${
                                activeTab === "users"
                                    ? "bg-blue-600 text-white"
                                    : "bg-white text-gray-700 border-gray-300"
                            }`}
                        >
                            Users ({usersData.length})
                        </button>
                    </div>

                    {/* --- BOOK DISPLAY SECTION (Uses booksData) --- */}
                    {activeTab === "books" && (
                        <div className="grid grid-cols-4 gap-6">
                            {booksData.length > 0 ? (
                                booksData.map((book) => ( // FIX: Map over booksData
                                    <div key={book._id} className="bg-white shadow-md rounded-lg p-4 text-center">
                                        <img
                                            src={book.imageUrl || 'https://via.placeholder.com/300x400?text=No+Image'} // Assume imageUrl field
                                            alt={book.title}
                                            className="w-full h-60 object-cover rounded-md mb-3"
                                        />
                                        <h2 className="font-semibold text-gray-800">{book.title}</h2>
                                        <p className="text-sm text-gray-600">{book.author}</p>
                                        <p className="text-blue-600 font-semibold">${book.price}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-4 text-center text-gray-500">No books found.</p>
                            )}
                        </div>
                    )}

                    {/* --- USER DISPLAY SECTION (Uses usersData) --- */}
                    {activeTab === "users" && (
                        <div className="grid grid-cols-3 gap-6">
                            {usersData.length > 0 ? (
                                usersData.map((user) => ( // FIX: Map over usersData
                                    <div key={user._id} className="bg-gray-100 p-4 rounded-lg shadow">
                                        <p className="text-red-600 text-sm mb-2">ID: {user._id}</p>
                                        <img
                                            src={user.img || 'https://cdn-icons-png.flaticon.com/128/3135/3135715.png'} // Assume img field or default
                                            alt={user.name}
                                            className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                                        />
                                        <h3 className="text-blue-600 font-semibold text-center">{user.username || user.name}</h3>
                                        <p className="text-orange-500 text-sm text-center">{user.email}</p>
                                    </div>
                                ))
                            ) : (
                                <p className="col-span-3 text-center text-gray-500">No users found.</p>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default AdminBooks;