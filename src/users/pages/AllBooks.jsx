import React, { useEffect, useState } from 'react';
import Header from '../components/Header';

const categories = [
  'Literary Fiction',
  'Philosophy',
  'Thriller',
  'Romance',
  'Horror',
  'Auto Biography',
  'Self-Help',
  'Politics',
  'No-filter',
];

const SearchAndFilterSection = () => {
  return (
    <div className="container mx-auto px-4 py-10">

      <h1 className="text-3xl font-normal text-center mb-8 tracking-wide">
        Collections
      </h1>

      <div className="flex justify-center mb-12">
        <input
          type="text"
          placeholder="Search By Title"
          className="w-full max-w-lg p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
        />
        <button className="bg-blue-800 text-white px-6 py-3 text-sm hover:bg-blue-900 transition duration-150">
          Search
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-64">
          <h2 className="text-xl font-normal mb-5">Filters</h2>
          <div className="space-y-3">
            {categories.map((category) => (
              <div key={category} className="flex items-center">
                <input
                  id={category}
                  type="radio"
                  defaultChecked={category === 'No-filter'}
                  className="h-4 w-4 text-black border-gray-300"
                />
                <label htmlFor={category} className="ml-3 text-sm text-gray-700">
                  {category}
                </label>
              </div>
            ))}
          </div>
        </aside>

        <main className="flex-grow min-h-[50vh]"></main>
      </div>
    </div>
  );
};

const AllBooks = () => {
  const [token, setToken] = useState("");

  useEffect(() => {
    setToken(sessionStorage.getItem("token"));
  }, []); // FIXED: only run once

  return (
    <div className="min-h-screen bg-white flex flex-col">

      <Header />

      {token ? (
        <div className="flex-grow">
          <SearchAndFilterSection />
        </div>
      ) : (
        <div className="text-center py-10 text-xl">
          Please login to view books.
        </div>
      )}



    </div>
  );
};

export default AllBooks;
