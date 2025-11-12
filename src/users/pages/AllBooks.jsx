// AllBooks.jsx

import React from 'react';
// Using react-icons to represent the search and user icons from the header
import { FaSearch, FaUserCircle } from 'react-icons/fa';
import Header from '../components/Header';

// Array for the filter options visible on the page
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

const AllBooks = () => {

    // --- Component Structure based on the screenshot ---

    <Header />

    const SearchAndFilterSection = () => (
        <div className="container mx-auto px-4 py-10">
            {/* Collections Title */}
            <h1 className="text-3xl font-normal text-center mb-8 tracking-wide">Collections</h1>

            {/* Search Bar Container */}
            {/* Note: The onSubmit is removed as per 'no logic' request */}
            <div className="flex justify-center mb-12">
                <input
                    type="text"
                    placeholder="Search By Title"
                    // Removed 'value' and 'onChange'
                    className="w-full max-w-lg p-3 border border-gray-300 focus:outline-none focus:ring-1 focus:ring-gray-400 text-sm"
                />
                <button
                    type="button" // Changed to button type to avoid form submission behavior
                    // Styling for the dark blue search button
                    className="bg-blue-800 text-white px-6 py-3 text-sm hover:bg-blue-900 transition duration-150"
                >
                    search
                </button>
            </div>

            {/* Main Content Grid: Filters and Book Display Area */}
            <div className="flex flex-col md:flex-row gap-8">
                {/* Filters Sidebar */}
                <aside className="w-full md:w-64">
                    <h2 className="text-xl font-normal mb-5">Filters</h2>
                    {/* The form tag is removed, and the element is purely structural */}
                    <div className="space-y-3">
                        {categories.map((category) => (
                            <div key={category} className="flex items-center">
                                <input
                                    id={category.toLowerCase().replace(' ', '-')}
                                    name="category"
                                    type="radio"
                                    // 'checked' is hardcoded to 'No-filter' to match the screenshot or simply removed
                                    defaultChecked={category === 'No-filter'}
                                    // Removed logic, making this purely visual
                                    className="h-4 w-4 text-black border-gray-300 focus:ring-black checked:bg-black"
                                />
                                <label
                                    htmlFor={category.toLowerCase().replace(' ', '-')}
                                    className="ml-3 text-sm text-gray-700"
                                >
                                    {category}
                                </label>
                            </div>
                        ))}
                    </div>
                </aside>

                {/* Books Display Area (Empty, matching the screenshot) */}
                <main className="flex-grow min-h-[50vh]">
                    {/* This area remains visually blank as per the original image */}
                </main>
            </div>
        </div>
    );

    const Footer = () => (
        // The footer uses the same dark background color as the header's secondary bar
        <footer className="bg-gray-800 text-white mt-16">
            <div className="container mx-auto px-4 py-6 flex flex-wrap justify-between items-center text-sm font-light">
                <div className="p-2 w-full sm:w-auto text-center sm:text-left hover:text-gray-300 cursor-pointer">
                    ABOUT US
                </div>
                <div className="p-2 w-full sm:w-auto text-center hover:text-gray-300 cursor-pointer">
                    NEWSLETTER
                </div>
                <div className="p-2 w-full sm:w-auto text-center sm:text-right hover:text-gray-300 cursor-pointer">
                    FOLLOW US
                </div>
            </div>
        </footer>
    );

    // --- Main Component Render ---
    return (
        <div className="min-h-screen bg-white flex flex-col">
            <Header />
            <div className="flex-grow">
                <SearchAndFilterSection />
            </div>
            <Footer />
        </div>
        
    );
};

export default AllBooks;