import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">
              <span className="text-blue-600">MediSense</span>
            </h2>
            <p className="mt-3 text-gray-600 max-w-sm leading-relaxed">
              AI-powered preventive healthcare platform for disease risk
              prediction, urgency scoring, and advisory reporting.
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-14">
            {/* Quick Links */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-3 text-gray-600">
                <li>
                  <Link to="/" className="hover:text-blue-600 transition">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/features"
                    className="hover:text-blue-600 transition"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about-us"
                    className="hover:text-blue-600 transition"
                  >
                    About
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="hover:text-blue-600 transition"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wide">
                Legal
              </h3>
              <ul className="mt-4 space-y-3 text-gray-600">
                <li>
                  <Link
                    to="/privacy"
                    className="hover:text-blue-600 transition"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link to="/terms" className="hover:text-blue-600 transition">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} MediSense. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
