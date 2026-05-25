import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { X, Activity, User, Mail, Lock } from "lucide-react";
import axios from "../api/axios";

const SignUp = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post("/auth/signup", {
      name,
      email,
      password,
    });

    localStorage.setItem("token", res.data.token);

    navigate("/dashboard");
  } catch (err) {
    console.error(err.response?.data || err.message);
    toast.error("Error occurred while signing up");
  }
};

  return (
    <div className="h-screen flex items-center justify-center px-4 overflow-hidden">
      <form
        onSubmit={handleSubmit}
        className="relative flex flex-col gap-3 w-80 sm:w-90 p-7 text-gray-700 bg-white rounded-xl shadow-2xl border border-gray-200"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={() => navigate("/")}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition"
        >
          <X size={22} />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center mb-4">
          <img src="/logo.png" alt="" className="h-10 w-auto mb-1" />
          <h2 className="text-xl font-semibold text-gray-500 text-center">
            User{" "}
            <span className="text-xl font-semibold text-blue-600 text-center">
              Signup
            </span>
          </h2>
        </div>

        {/* Name */}
        <div>
          <label className="text-md font-medium text-gray-700">Full Name</label>
          <div className="relative mt-1.5">
            <User className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-gray-300 px-10 py-2.5 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
              type="text"
              required
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-md font-medium text-gray-700">
            Email Address
          </label>
          <div className="relative mt-1.5">
            <Mail className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-xl border border-gray-300 px-10 py-2.5 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
              type="email"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="text-md font-medium text-gray-700">Password</label>
          <div className="relative mt-1.5">
            <Lock className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a secure password"
              className="w-full rounded-xl border border-gray-300 px-10 py-2.5 text-gray-800 focus:ring-2 focus:ring-blue-500 outline-none transition"
              type="password"
              required
            />
          </div>
        </div>

        {/* Button */}
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-full py-2 mt-1 font-medium shadow-md transition-transform transform hover:-translate-y-1">
          Sign Up
        </button>

        {/* Footer */}
        <p className="text-md text-gray-500 text-center">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-indigo-600 font-medium cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
};

export default SignUp;
