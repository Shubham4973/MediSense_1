import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  User,
  Mail,
  LogOut,
  Pencil,
  Save,
} from "lucide-react";

const Profile = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [editMode, setEditMode] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  // FETCH PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get("/profile");

        setUser(res.data);

        setFormData({
          name: res.data.name,
          email: res.data.email,
        });
      } catch (err) {
        console.error(err.response?.data || err.message);

        toast.error("Session expired. Please login again.");

        localStorage.removeItem("token");

        navigate("/login");
      }
    };

    fetchProfile();
  }, [navigate]);

  // INPUT CHANGE
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // UPDATE PROFILE
  const handleUpdate = async () => {
    try {
      const res = await axios.put("/profile/update", formData);

      setUser(res.data.user);

      toast.success("Profile updated successfully");

      setEditMode(false);
    } catch (err) {
      toast.error("Failed to update profile");
    }
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");

    toast.success("Logged out successfully!");

    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

return (
  <div className="min-h-screen bg-[#f5f7fb] px-6 py-12">

    <div className="max-w-2xl mx-auto">

      {/* CARD */}
      <div
        className="relative bg-white rounded-[32px]
        border border-gray-200 shadow-xl shadow-gray-100/50
        overflow-hidden"
      >

        {/* TOP LIGHT */}
        <div
          className="absolute top-0 inset-x-0 h-32
          bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-cyan-500/10"
        />

        <div className="relative p-8">

          {/* TOP */}
          <div className="flex items-start justify-between">

            <div className="flex items-center gap-5">

              {/* AVATAR */}
              <div
                className="w-20 h-20 rounded-3xl
                bg-gradient-to-br from-indigo-500 to-blue-500
                flex items-center justify-center
                shadow-lg shadow-blue-500/20"
              >
                <User className="w-10 h-10 text-white" />
              </div>

              {/* USER INFO */}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                  {user?.name}
                </h1>

                <p className="text-gray-500 mt-1 text-[15px]">
                  {user?.email}
                </p>
              </div>
            </div>

            {/* EDIT */}
            <button
              onClick={() => setEditMode(!editMode)}
              className="h-11 px-5 rounded-2xl
              bg-gray-100 hover:bg-gray-200
              transition-all duration-200
              flex items-center gap-2
              text-gray-700 font-medium"
            >
              <Pencil size={16} />

              {editMode ? "Cancel" : "Edit"}
            </button>
          </div>

          {/* FORM */}
          <div className="mt-10 space-y-6">

            {/* NAME */}
            <div>
              <label className="text-sm text-gray-500 mb-2 block">
                Full Name
              </label>

              {editMode ? (
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full h-14 px-5 rounded-2xl
                  border border-gray-200 bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-blue-200
                  text-gray-800"
                />
              ) : (
                <div
                  className="h-14 px-5 rounded-2xl
                  bg-gray-50 border border-gray-200
                  flex items-center text-gray-800 font-medium"
                >
                  {user?.name}
                </div>
              )}
            </div>

            {/* EMAIL */}
            <div>
              <label className="text-sm text-gray-500 mb-2 block">
                Email Address
              </label>

              {editMode ? (
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full h-14 px-5 rounded-2xl
                  border border-gray-200 bg-gray-50
                  focus:outline-none focus:ring-2 focus:ring-blue-200
                  text-gray-800"
                />
              ) : (
                <div
                  className="h-14 px-5 rounded-2xl
                  bg-gray-50 border border-gray-200
                  flex items-center text-gray-800 font-medium"
                >
                  {user?.email}
                </div>
              )}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="flex gap-4 mt-10">

            {editMode && (
              <button
                onClick={handleUpdate}
                className="flex-1 h-14 rounded-2xl
                bg-gray-900 hover:bg-black
                text-white font-semibold
                flex items-center justify-center gap-2
                transition-all duration-200"
              >
                <Save size={18} />
                Save Changes
              </button>
            )}

            <button
              onClick={handleLogout}
              className="h-14 px-6 rounded-2xl
              bg-red-50 hover:bg-red-100
              text-red-600 font-semibold
              flex items-center justify-center gap-2
              transition-all duration-200"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
export default Profile;