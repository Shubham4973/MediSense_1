import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center px-6 md:px-16 lg:px-24 xl:px-40 mb-16">
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-800 mb-4">
        Contact{" "}
        <span className="bg-gradient-to-r from-indigo-700 via-blue-600 to-indigo-500 bg-clip-text text-transparent">
          MediSense
        </span>
      </h1>

      <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        MediSense is a final-year healthcare screening and advisory project. If
        you have questions, suggestions, or would like to know more about our
        work, feel free to reach out.
      </p>

      {/* Contact Info */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 text-left w-full max-w-5xl">
        {/* Email */}
        <div className="flex flex-col items-center bg-white shadow-md rounded-2xl p-7 hover:shadow-lg transition">
          <Mail className="w-8 h-8 text-indigo-600 mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            Email Support
          </h3>
          <p className="text-gray-500 text-md">activities.shubham@gmail.com</p>
        </div>

        {/* Phone */}
        <div className="flex flex-col items-center text-center bg-white shadow-md rounded-2xl p-7 hover:shadow-lg transition">
          <Phone className="w-8 h-8 text-indigo-600 mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            Phone Contact
          </h3>
          <p className="mt-2 text-gray-600 text-md leading-relaxed">
            Available via college communication
          </p>
        </div>

        {/* Location */}
        <div className="flex flex-col items-center bg-white shadow-md rounded-2xl p-7 hover:shadow-lg transition">
          <MapPin className="w-8 h-8 text-indigo-600 mb-3" />
          <h3 className="text-lg font-semibold text-gray-800 mb-1">
            Institution
          </h3>
          <p className="text-gray-500 text-md">Kolkata,West Bengal, India</p>
        </div>
      </div>

      {/* Contact Form */}
      <form className="bg-white shadow-lg rounded-2xl p-8 mt-16 w-full max-w-3xl text-left">
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Send Us a Message
        </h2>
        <p className="text-gray-500 text-sm mb-8">
          This form is for academic feedback and project-related queries only.
        </p>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <input
            type="text"
            placeholder="Your Name"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <input
          type="text"
          placeholder="Subject"
          className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <textarea
          rows="5"
          placeholder="Write your message here..."
          className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 mb-6"
        ></textarea>

        {/* Button */}
        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full px-10 py-3 font-medium shadow-md flex items-center gap-2 transition hover:-translate-y-0.5"
        >
          Submit Message <Send className="w-5 h-5" />
        </button>

        {/* Disclaimer */}
        <p className="text-xs text-gray-400 mt-4">
          *MediSense does not provide medical consultation. This contact form is
          intended for project communication only.
        </p>
      </form>
    </section>
  );
};

export default Contact;
