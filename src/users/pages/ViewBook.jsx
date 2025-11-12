// ViewBook.jsx

import React from 'react';
import Header from '../components/Header';

const ViewBook = () => {

    // Hardcoded data based on the screenshot for demonstration
    const book = {
        title: "Becoming",
        author: "Michelle Obama",
        coverImage: "https://hips.hearstapps.com/hmg-prod/images/hbz-michelle-obama-07-1591898689.jpg?resize=980:*", // Placeholder image URL
        publisher: "Crown (North America), Viking Press (Commonwealth)",
        sellerMail: "neela@gmail.com",
        realPrice: "$ 25",
        language: "English",
        numPages: "448",
        isbn: "978-1-5247-6313-8 (Hardcover)",
        description: "Becoming is a deeply personal memoir by Michelle Obama, chronicling her journey from her childhood on the South Side of Chicago to her tenure as the First Lady of the United States. The book is divided into three sections: 'Becoming Me,' 'Becoming Us,' and 'Becoming More,' each reflecting different phases of her life. Michelle discusses her experiences with race, identity, and the challenges of balancing career and family. She also delves into her public health initiatives and her role in the White House, offering readers an intimate look at her life and the decisions that shaped her path."
    };

    const BookDetailsSection = () => (
      <>
      <Header />
        <div className="container mx-auto px-4 py-10 mt-8 mb-16 max-w-5xl bg-white shadow-lg rounded-lg overflow-hidden relative">
            {/* Top right icon (circular arrow/refresh icon) */}
            <div className="absolute top-4 right-4 text-gray-400 text-xl cursor-pointer">
                &#x21BB; {/* Unicode for a circular arrow / refresh icon */}
            </div>

            <div className="flex flex-col md:flex-row gap-8 p-6">
                {/* Book Cover Image */}
                <div className="md:w-1/3 flex justify-center items-start">
                    {/* Using a placeholder image or a real image from the hardcoded data */}
                    <img
                        src={book.coverImage}
                        alt={`${book.title} cover`}
                        className="w-full h-auto max-w-xs object-contain shadow-lg"
                        style={{ maxHeight: '400px' }} // Constrain height to match screenshot proportion
                    />
                </div>

                {/* Book Information */}
                <div className="md:w-2/3">
                    <h1 className="text-4xl font-normal text-gray-800 mb-2">{book.title}</h1>
                    <p className="text-blue-700 text-lg mb-6">- {book.author}</p>

                    {/* Key Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-gray-700 text-sm mb-8">
                        <div>
                            <span className="font-semibold">Publisher : </span>{book.publisher}
                        </div>
                        <div>
                            <span className="font-semibold">Language : </span>{book.language}
                        </div>
                        <div>
                            <span className="font-semibold">Seller Mail : </span><a href={`mailto:${book.sellerMail}`} className="text-blue-600 hover:underline">{book.sellerMail}</a>
                        </div>
                        <div>
                            <span className="font-semibold">No. of pages : </span>{book.numPages}
                        </div>
                        <div>
                            <span className="font-semibold">Real Price : </span><span className="line-through">{book.realPrice}</span>
                        </div>
                        <div>
                            <span className="font-semibold">ISBN : </span>{book.isbn}
                        </div>
                    </div>

                    {/* Book Description */}
                    <p className="text-gray-700 leading-relaxed text-justify mb-8">
                        {book.description}
                    </p>

                    {/* Action Buttons */}
                    <div className="flex justify-end space-x-4 mt-8">
                        <button className="flex items-center bg-blue-700 text-white px-6 py-3 rounded-md hover:bg-blue-800 transition duration-150 shadow-md">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                            Back
                        </button>
                        <button className="bg-green-700 text-white px-6 py-3 rounded-md hover:bg-green-800 transition duration-150 shadow-md">
                            Buy $ 23
                        </button>
                    </div>
                </div>
            </div>
        </div>
        </>
    );

    // --- Main Component Render ---
    return (
        <div className="min-h-screen bg-gray-100 flex flex-col">
            <main className="flex-grow">
                <BookDetailsSection />
            </main>
        </div>
    );
};

export default ViewBook;