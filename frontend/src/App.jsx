import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/global/Navbar";
import Footer from "./components/global/Footer";
import ScrollToTop from "./components/global/ScrollToTop";
import PrivateRoute from "./components/PrivateRoute";
import NavbarDashboard from "./components/dashboard/NavbarDashboard";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Reports from "./pages/Reports";

import DiabetesForm from "./pages/Disease Pages/DiabetesForm";
import HeartForm from "./pages/Disease Pages/HeartForm";
import LiverForm from "./pages/Disease Pages/LiverForm";

import Screening from "./pages/Screening";

const App = () => {
  const location = useLocation();

  const isAuthPage =
    location.pathname === "/login" || location.pathname === "/signup";

  const isDashboardPage =
    location.pathname.startsWith("/dashboard") ||
    location.pathname.startsWith("/profile") ||
    location.pathname.startsWith("/reports") ||
    location.pathname.startsWith("/screening")||
    location.pathname.startsWith("/setting");

  return (
    <div>
      <Toaster position="top-right" reverseOrder={false} />
      <ScrollToTop />
      {/* Navbar only on normal pages */}
      {!isAuthPage && (
        isDashboardPage ? <NavbarDashboard /> : <Navbar />
      )}

      {/* Page Content Wrapper */}
      <div className={`px-5 ${isAuthPage ? "" : "mt-24"}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about-us" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/screening"
            element={
              <PrivateRoute>
                <Screening />
              </PrivateRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <PrivateRoute>
                <Reports />
              </PrivateRoute>
            }
          />
          <Route path="/screening/diabetes" element={<PrivateRoute><DiabetesForm /></PrivateRoute>} />
          <Route path="/screening/heart" element={<PrivateRoute><HeartForm /></PrivateRoute>} />
          <Route path="/screening/kidney" element={<PrivateRoute><LiverForm /></PrivateRoute>} />
        </Routes>
      </div>

      {/* Footer only on normal pages */}
      <div className="mt-20">{!isAuthPage && !isDashboardPage && <Footer />}</div>
    </div>
  );
};

export default App;
