import React, { useState } from "react";
import { MapPin, X } from "lucide-react";
import Header from "../components/Header";

const Careers = () => {
  const [showForm, setShowForm] = useState(false);

  const toggleForm = () => {
    setShowForm(!showForm);
  };

  return (
    <>
      <Header />
    <div className="min-h-screen bg-gray-50 pt-16 pb-20">
      {/* Header Section */}
      <div className="text-center max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Careers</h1>
        <p className="text-gray-700 mb-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
          inventore placeat nemo voluptatem iure, iste asperiores quia amet
          sint, similique corrupti praesentium delectus nesciunt odit
          laudantium. Beatae repudiandae amet odit! Lorem ipsum dolor sit amet,
          consectetur adipisicing elit. Soluta, doloremque ullam itaque atque
          totam quasi molestias cumque ducimus fuga voluptate suscipit vel
          distinctio omnis voluptates obcaecati quidem quas iure? Facere?
        </p>
      </div>

      {/* Search Section */}
      <div className="flex justify-center mb-10">
        <input
          type="text"
          placeholder="Job Title"
          className="border border-gray-300 px-4 py-2 rounded-l-md w-72 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="bg-green-700 text-white px-5 rounded-r-md hover:bg-green-800">
          Search
        </button>
      </div>

      {/* Job Openings */}
      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-lg p-6">
        <h2 className="text-2xl font-semibold mb-6">Current Openings</h2>

        <div className="border rounded-md p-5 mb-6 flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold">HR Assistant</h3>
            <div className="flex items-center text-gray-600 text-sm mb-2">
              <MapPin className="w-4 h-4 mr-2 text-blue-600" /> Kochi
            </div>
            <p className="text-sm text-gray-700">Job Type: Full-time</p>
            <p className="text-sm text-gray-700">Salary: ₹20,000 - ₹30,000 / month</p>
            <p className="text-sm text-gray-700">Qualification: Graduate</p>
            <p className="text-sm text-gray-700">Experience: 1–2 years</p>
            <p className="text-sm text-gray-700">Description: Assisting HR team in recruitment and daily activities.</p>
          </div>

          <button
            onClick={toggleForm}
            className="bg-blue-600 text-white px-5 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Apply
          </button>
        </div>
      </div>

      {/* Offcanvas Application Form */}
      {showForm && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={toggleForm}
          ></div>

          {/* Form Drawer */}
          <div className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-xl z-50 transition-transform duration-300 overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h2 className="text-xl font-semibold">Apply for HR Assistant</h2>
              <button onClick={toggleForm}>
                <X className="h-6 w-6 text-gray-600 hover:text-black" />
              </button>
            </div>

            <form className="p-6 flex flex-col gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Full Name
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone Number
                </label>
                <input
                  type="tel"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Qualification
                </label>
                <input
                  type="text"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter qualification"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Email ID
                </label>
                <input
                  type="email"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Cover Letter
                </label>
                <textarea
                  rows="4"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  placeholder="Write your cover letter"
                ></textarea>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Upload Resume
                </label>
                <input
                  type="file"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-green-600 text-white py-2 rounded-md mt-2 hover:bg-green-700 transition"
              >
                Submit Application
              </button>
            </form>
          </div>
        </>
      )}
    </div>
    </>
  );
};

export default Careers;
