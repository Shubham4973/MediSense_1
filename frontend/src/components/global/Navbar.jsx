import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { ArrowRight, Menu, X } from "lucide-react";

const Navbar = () => {
  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Features", path: "/features" },
    { title: "About Us", path: "/about-us" },
    { title: "Contact", path: "/contact" },
  ];

  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white h-20 flex items-center justify-between px-6 md:px-10 fixed top-0 left-0 w-full z-50 shadow-md">
      {/* Logo */}
      <NavLink to="/" className="hover:opacity-80 transition">
        <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
      </NavLink>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-8">
        {navLinks.map((link, index) => (
          <NavLink
            key={index}
            to={link.path}
            className={({ isActive }) =>
              `text-lg font-medium tracking-wide transition ${
                isActive ? "text-blue-600" : "text-gray-800 hover:text-blue-500"
              }`
            }
          >
            {link.title}
          </NavLink>
        ))}

        {/* Get Started Button */}
        <button
          onClick={() => navigate("/signup")}
          className="ml-4 px-5 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition flex items-center gap-2"
        >
          Get Started <ArrowRight size={18} />
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-800"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Dropdown */}
      {open && (
        <div className="absolute top-20 left-0 w-full bg-white shadow-lg border-t md:hidden">
          <div className="flex flex-col items-center gap-6 py-8">
            {navLinks.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `text-lg font-medium transition ${
                    isActive
                      ? "text-blue-600"
                      : "text-gray-800 hover:text-blue-500"
                  }`
                }
              >
                {link.title}
              </NavLink>
            ))}

            {/* Mobile Button */}
            <button
              onClick={() => {
                navigate("/signup");
                setOpen(false);
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition flex items-center gap-2"
            >
              Get Started <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
