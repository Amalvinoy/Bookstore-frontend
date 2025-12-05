import React from "react";
import Header from "../components/Header";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getHomeBooksAPI } from "../../services/allAPI";

const Home = () => {
  // Books data
  const [books, setBooks] = useState([]);

  const handleHomeBooks = async () => {
    try {
      const response = await getHomeBooksAPI();
      if (response.status === 200) {
        // FIX: Set state to response.data, which holds the array of books
        console.log(response.data);
        setBooks(response.data);
      } else {
        console.log("Error in fetching home books");
      }
    } catch (error) {
      console.error("API call failed:", error);
    }
  };

  // Featured authors data
  const authors = [
    {
      id: 1,
      name: "Paulo Coelho",
      bio: "Brazilian lyricist and novelist, best known for his novel 'The Alchemist'.",
      image:
        "data:image/jpeg;base64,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",
    },
    {
      id: 2,
      name: "J.K. Rowling",
      bio: "British author, philanthropist, and creator of the Harry Potter fantasy series.",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/5/5d/J._K._Rowling_2010.jpg",
    },
    {
      id: 3,
      name: "James Clear",
      bio: "American author and speaker known for his book 'Atomic Habits' about personal improvement.",
      image:
        "data:image/jpeg;base64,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",
    },
  ];

  // Testimonials data (omitted for brevity)
  const testimonials = [
    // ... testimonials data ...
  ];

  useEffect(() => {
    handleHomeBooks();
  }, []);

  return (
    <>
      <Header />
      <div className="w-full">
        {/* Hero Section */}
        <section
          className="h-[60vh] bg-cover bg-center flex flex-col items-center justify-center text-center text-white"
          style={{
            backgroundImage:
              "url('https://images.pexels.com/photos/733857/pexels-photo-733857.jpeg')",
          }}
        >
          <div className="bg-black bg-opacity-50 p-8 rounded-xl">
            <h2 className="text-4xl font-semibold mb-2">Wonderful Gifts</h2>
            <p className="text-lg mb-6">Give your family and friends a book</p>

            <div className="relative w-80 mx-auto">
              <input
                type="text"
                placeholder="Search Books"
                className="w-full px-5 py-3 rounded-full text-gray-700 focus:outline-none"
              />
              <span className="absolute right-5 top-3 text-gray-500 text-lg">
                🔍
              </span>
            </div>
          </div>
        </section>

        {/* START: NEW ARRIVALS COLLECTION SECTION */}
        <section className="py-12 px-6 text-center bg-white">
          <h3 className="text-sm text-gray-500 tracking-wide mb-2">
            NEW ARRIVALS
          </h3>
          <h2 className="text-3xl font-bold mb-10 text-gray-800">
            Latest in Our Collection
          </h2>

          {/* Adjusted grid to ensure a maximum of 3 columns and center the container */}
          <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl">
            {/* Slice the array to display a maximum of 3 books */}
            {books?.length > 0 ? (
              books.slice(0, 3).map((book) => (
                <Link to={`/book-details/${book._id}`} key={book._id}>
                  <div
                    className="bg-gray-50 rounded-lg shadow-lg overflow-hidden h-full flex flex-col hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 text-left"
                  >
                    {/* Book Image */}
                    <div className="h-72 w-full overflow-hidden">
                      <img
                        src={book.imageUrl || 'https://via.placeholder.com/300x400?text=No+Image'}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Book Details */}
                    <div className="p-4 flex-grow flex flex-col justify-between">
                      <div>
                        <h4 className="text-xl font-bold truncate mb-1 text-gray-900">
                          {book.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3">
                          by {book.author}
                        </p>
                      </div>
                      {/* Price */}
                      <span className="text-2xl font-extrabold text-green-600">
                        ${book.discountPrice || book.price || 'N/A'}
                      </span>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <p className="col-span-full text-gray-500">
                No new arrivals available right now.
              </p>
            )}
          </div>
          
          {/* Link to view all books */}
          <Link to={'/books'}>
            <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition duration-300">
                View All Collections
            </button>
          </Link>
        </section>
        {/* END: NEW ARRIVALS COLLECTION SECTION */}


        {/* Featured Authors Section (Kept as is) */}
        <section className="bg-gray-100 py-12 px-6 text-center">
          <h3 className="text-sm text-gray-500 tracking-wide mb-2">
            FEATURED AUTHORS
          </h3>
          <h2 className="text-2xl font-semibold mb-10">
            Meet the Minds Behind the Stories
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
            {authors.map((author) => (
              <div
                key={author.id}
                className="bg-white shadow-md rounded-xl w-64 overflow-hidden hover:shadow-xl transition-shadow"
              >
                <img
                  src={author.image}
                  alt={author.name}
                  className="h-72 w-full object-cover"
                />
                <div className="p-4">
                  <h4 className="font-semibold text-lg mb-2">{author.name}</h4>
                  <p className="text-sm text-gray-600">{author.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <Link to={'/books'}>
            <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition duration-300">
              View All Books
            </button>
          </Link>
        </section>

        {/* Testimonials Section (Kept as is) */}
        <section className="py-12 px-6 bg-white text-center">
          <h3 className="text-sm text-gray-500 tracking-wide mb-2">
            TESTIMONIALS
          </h3>
          <h2 className="text-2xl font-semibold mb-10">
            What Our Readers Say
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 justify-items-center">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-gray-50 shadow-md rounded-xl p-6 max-w-sm hover:shadow-xl transition-shadow"
              >
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
                />
                <p className="italic text-gray-700 mb-4">"{testimonial.text}"</p>
                <h4 className="font-semibold text-gray-900">
                  — {testimonial.name}
                </h4>
              </div>
            ))}
          </div>
        </section>

        {/* Footer Section (Kept as is) */}
        <footer className="bg-black text-white py-8 text-center">
          <div className="mb-4">
            <h2 className="text-xl font-semibold mb-2">BookStore</h2>
            <p className="text-gray-400 text-sm">
              © {new Date().getFullYear()} BookStore. All rights reserved.
            </p>
          </div>
          <div className="flex justify-center gap-6 text-gray-400 text-sm">
            <a href="#" className="hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white">
              Contact Us
            </a>
          </div>
        </footer>
      </div>
    </>
  );
};

export default Home;