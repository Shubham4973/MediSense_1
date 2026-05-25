import React from "react";
import NavbarDashboard from "../components/dashboard/NavbarDashboard";
import DiseaseCards from "../components/screening/DiseaseCards";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Screening = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-6 lg:px-12 py-8">
      
      {/* Navbar */}
      <NavbarDashboard />

      {/* Header (MATCHED with DiabetesForm) */}
      <div className="mb-10 text-center relative">
        
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow text-gray-700 transition"
        >
          <ChevronLeft size={24} />
          <span className="text-lg font-medium">Back</span>
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900">
          Select Conditions for Screening
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-500 mt-2">
          Choose a condition to begin AI-based health risk assessment
        </p>
      </div>

      {/* Cards Section */}
      <DiseaseCards />
      <div className="mt-10 text-center">
        <p className="text-gray-500 text-lg">
          More diseases will be added soon..
        </p>
      </div>
    </div>
  );
};

export default Screening;