import React from "react";
import { MapPin, Phone, Mail, Send } from "lucide-react";
import Header from "../components/Header";

const Contacts = () => {
  return (
    <>
    <Header />
    <div className="min-h-screen flex flex-col items-center pt-20 pb-16 bg-gray-50">
      {/* Header */}
      <div className="max-w-4xl text-center mb-10 px-4">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">Contacts</h1>
        <p className="text-gray-700 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio
          inventore placeat nemo voluptatem iure, iste asperiores quia amet
          sint, similique corrupti praesentium delectus nesciunt odit laudantium.
          Beatae repudiandae amet odit! Lorem ipsum dolor sit amet, consectetur
          adipisicing elit. Soluta, doloremque ullam itaque atque totam quasi
          molestias cumque ducimus fuga voluptate suscipit vel distinctio omnis
          voluptates obcaecati quidem quas iure? Facere?
        </p>
      </div>

      {/* Contact Info */}
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 mb-12">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gray-200 rounded-full">
            <MapPin className="text-gray-800 h-5 w-5" />
          </div>
          <p className="text-gray-700">
            123 Main Street, Apt 4B, <br /> Anytown, CA 91234
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gray-200 rounded-full">
            <Phone className="text-gray-800 h-5 w-5" />
          </div>
          <p className="text-gray-700">+91 9874561230</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="p-3 bg-gray-200 rounded-full">
            <Mail className="text-gray-800 h-5 w-5" />
          </div>
          <p className="text-gray-700">Bookstore@gmail.com</p>
        </div>
      </div>

      {/* Contact Form and Map */}
      <div className="flex flex-col md:flex-row justify-center gap-8 w-11/12 max-w-6xl">
        {/* Contact Form */}
        <div className="bg-gray-100 shadow-md rounded-lg p-6 w-full md:w-1/2">
          <h2 className="text-lg font-semibold mb-4 text-center text-gray-800">
            Send me Message
          </h2>
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Name"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email Id"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Message"
              rows="4"
              className="p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-gray-900 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Send <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="w-full md:w-1/2 h-[400px] rounded-lg overflow-hidden shadow-md">
          <iframe
            title="map"
            src="https://www.google.com/maps?q=Kakkanad,Kerala&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
    </>
  );
};

export default Contacts;
