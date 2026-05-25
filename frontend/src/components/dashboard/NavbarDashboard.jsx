import React, { useState, useRef, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  CircleUserRound,
  User,
  UserCog,
  LogOut,
} from "lucide-react";
import toast from "react-hot-toast";

const NavbarDashboard = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef();

  // Close dropdown outside click
  useEffect(() => {
    const handler = (e) => {
      if (!dropdownRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handler);

    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");

    toast.success("Logged out successfully!");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 
      bg-white/90 backdrop-blur-md border-b border-gray-200
      shadow-sm"
    >
      <div className="h-20 flex items-center justify-between px-6 lg:px-10">

        {/* LOGO */}
        <NavLink
          to="/dashboard"
          className="hover:opacity-80 transition"
        >
          <img
            src="/logo.png"
            alt="Logo"
            className="h-10 w-auto object-contain"
          />
        </NavLink>

        {/* RIGHT SECTION */}
        <div className="flex items-center gap-3 md:gap-5">

          {/* REPORTS BUTTON */}
          <button
            onClick={() => navigate("/reports")}
            className="hidden md:flex items-center gap-2
            px-5 py-2.5 rounded-xl
            bg-gray-900 text-white font-medium
            hover:bg-black transition-all duration-200
            shadow-sm hover:shadow-md"
          >
            View Reports
          </button>


          {/* PROFILE */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-2 
              px-3 py-2 rounded-xl
              hover:bg-gray-100 transition"
            >
              <CircleUserRound
                size={24}
                className="text-gray-700"
              />

              <ChevronDown
                size={18}
                className={`text-gray-500 transition-transform duration-200 ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* DROPDOWN */}
{open && (
  <div
    className="absolute right-0 mt-3 w-52
    bg-white border border-gray-200
    rounded-2xl shadow-xl overflow-hidden
    animate-in fade-in zoom-in-95 duration-200"
  >

    {/* MENU */}
    <div className="py-2">

      {/* PROFILE */}
      <button
        onClick={() => {
          navigate("/profile");
          setOpen(false);
        }}
        className="flex items-center gap-3
        w-full px-5 py-3 text-left
        hover:bg-gray-50 transition"
      >
        <User size={18} className="text-gray-600" />

        <span className="text-gray-700 font-medium">
          Profile
        </span>
      </button>

      {/* DIVIDER */}
      <div className="my-2 border-t border-gray-100" />

      {/* LOGOUT */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3
        w-full px-5 py-3 text-left
        text-red-600 hover:bg-red-50 transition"
      >
        <LogOut size={18} />

        <span className="font-medium">
          Logout
        </span>
      </button>
    </div>
  </div>
)}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarDashboard;