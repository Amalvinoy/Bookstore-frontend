import React, { useState } from 'react';
import AdminHeader from '../components/AdminHeader';
import AdminSidebar from '../components/AdminSidebar';
import Header from '../../users/components/Header';

function AdminBooks() {
  const [activeTab, setActiveTab] = useState("books");

  const books = [
    { id: 1, title: "The Da Vinci Code", author: "Dan Brown", price: "$20", img: "https://tse1.mm.bing.net/th/id/OIP.uj8yqSfFjkSq_XKQ6nA_fgHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
    { id: 2, title: "Ikigai", author: "Héctor García and Francesc Miralles", price: "$15", img: "https://m.media-amazon.com/images/I/71tbalAHYCL.jpg" },
    { id: 3, title: "The Psychology of Money", author: "Morgan Housel", price: "$23", img: "https://m.media-amazon.com/images/I/81Lb75rUhLL.jpg" },
    { id: 4, title: "The Secret", author: "Rhonda Byrne", price: "$28", img: "https://tse3.mm.bing.net/th/id/OIP.qbQmI5b6rIKsr05Gxj8pIQHaKx?rs=1&pid=ImgDetMain&o=7&rm=3" },
  ];

  const users = [
    { id: "68149df73fc4537fd82165bc", name: "Neel", email: "neel@gmail.com", img: "https://cdn-icons-png.flaticon.com/128/4140/4140048.png" },
    { id: "6818758030c009c2f69083b1", name: "Max", email: "max@gmail.com", img: "https://cdn-icons-png.flaticon.com/128/236/236831.png" },
    { id: "6819dbb4099e3328fcf2e1a4", name: "Amiya Kiran", email: "amiya@gmail.com", img: "https://cdn-icons-png.flaticon.com/128/3135/3135715.png" },
    { id: "68390aba066b333a705d6206", name: "Amritha Luminar", email: "amritha@gmail.com", img: "https://cdn-icons-png.flaticon.com/128/236/236832.png" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
   
      <Header />
      <AdminHeader />

      
      <div className="flex flex-1">

        <div className="w-64 bg-blue-100 shadow-md">
          <AdminSidebar />
        </div>

        <div className="flex-1 p-10">
          <h1 className="text-2xl font-semibold text-center mb-6">All Books</h1>

          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setActiveTab("books")}
              className={`px-5 py-2 border rounded ${
                activeTab === "books"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Book List
            </button>

            <button
              onClick={() => setActiveTab("users")}
              className={`px-5 py-2 border rounded ${
                activeTab === "users"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 border-gray-300"
              }`}
            >
              Users
            </button>
          </div>

   
          {activeTab === "books" && (
            <div className="grid grid-cols-4 gap-6">
              {books.map((book) => (
                <div key={book.id} className="bg-white shadow-md rounded-lg p-4 text-center">
                  <img
                    src={book.img}
                    alt={book.title}
                    className="w-full h-60 object-cover rounded-md mb-3"
                  />
                  <h2 className="font-semibold text-gray-800">{book.title}</h2>
                  <p className="text-sm text-gray-600">{book.author}</p>
                  <p className="text-blue-600 font-semibold">{book.price}</p>
                </div>
              ))}
            </div>
          )}

         
          {activeTab === "users" && (
            <div className="grid grid-cols-3 gap-6">
              {users.map((user) => (
                <div key={user.id} className="bg-gray-100 p-4 rounded-lg shadow">
                  <p className="text-red-600 text-sm mb-2">ID: {user.id}</p>
                  <img
                    src={user.img}
                    alt={user.name}
                    className="w-20 h-20 rounded-full mx-auto mb-3 object-cover"
                  />
                  <h3 className="text-blue-600 font-semibold text-center">{user.name}</h3>
                  <p className="text-orange-500 text-sm text-center">{user.email}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}

export default AdminBooks;