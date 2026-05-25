import React, { useEffect, useState } from "react";
import axios from "../api/axios";
import toast from "react-hot-toast";
import {
  FileText,
  CalendarDays,
  TrendingUp,
  Info,
  ChevronLeft
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Reports = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expandedCards, setExpandedCards] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("/predict/my-reports");
        setReports(res.data);
      } catch (err) {
        console.error(err.response?.data || err.message);
        toast.error("Failed to fetch reports");
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, []);

  const getRiskColor = (risk) => {
    if (risk === "High") return "text-red-600 bg-red-50";
    if (risk === "Moderate") return "text-yellow-600 bg-yellow-50";
    return "text-green-600 bg-green-50";
  };

  const toggleCard = (index) => {
  setExpandedCards((prev) => ({
    ...prev,
    [index]: !prev[index],
  }));
};

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center text-gray-600 text-lg">
        Loading reports...
      </div>
    );
  }

  return (
    <div className="min-h-screen px-6 lg:px-12 py-8 ">

      <div className="mb-10 text-center relative">
        
        {/* Back Button */}
        <button
          onClick={() => navigate("/dashboard")}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow text-gray-700 transition"
        >
          <ChevronLeft size={24} />
          <span className="text-lg font-medium">Back</span>
        </button>

        {/* Title */}
        <h1 className="text-4xl font-bold text-gray-900">
          My Health Reports
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-gray-500 mt-2">
          View your previous AI-based health assessments and insights
        </p>
      </div>

      {/* CONTENT */}
      {reports.length === 0 ? (
        <div className="text-center text-gray-500 text-lg">
          No reports found.
        </div>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-2">
          {reports.map((report, index) => (
            <div
  key={index}
  className="group relative bg-white border border-gray-200 rounded-2xl p-6 
  shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 
  overflow-hidden"
>
  {/* SUBTLE TOP GRADIENT GLOW */}
  <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-gray-200 to-transparent opacity-0 group-hover:opacity-100 transition" />

  {/* LEFT ACCENT BAR */}
  <div
    className={`absolute left-0 top-0 h-full w-1.5 ${
      report.risk === "High"
        ? "bg-red-500"
        : report.risk === "Moderate"
        ? "bg-yellow-500"
        : "bg-green-500"
    }`}
  />

  {/* HEADER */}
  <div className="flex justify-between items-start mb-5 ml-2">
    <div>
      <p className="text-xs uppercase tracking-wide text-gray-400">
        Report
      </p>

      {/* TITLE (UPGRADED) */}
      <h2 className="text-xl font-bold text-gray-900 capitalize tracking-tight">
        {report.type}
      </h2>
    </div>

    {/* RISK BADGE */}
    <span
      className={`px-4 py-1.5 rounded-full text-sm font-semibold tracking-wide
      ${
        report.risk === "High"
          ? "bg-red-100 text-red-700 ring-1 ring-red-200"
          : report.risk === "Moderate"
          ? "bg-yellow-100 text-yellow-700 ring-1 ring-yellow-200"
          : "bg-green-100 text-green-700 ring-1 ring-green-200"
      }`}
    >
      {report.risk}
    </span>
  </div>

  {/* KPI STRIP */}
  <div className="grid grid-cols-2 gap-4 mb-6 ml-2">
    
    {/* PROBABILITY (COLOR BASED ON RISK) */}
    <div className="bg-gray-50 rounded-xl p-4">
      <p className="text-xs text-gray-400 mb-1">Risk Probability</p>
      
      <h3
        className={`text-3xl font-extrabold tracking-tight
        ${
          report.risk === "High"
            ? "text-red-600"
            : report.risk === "Moderate"
            ? "text-yellow-600"
            : "text-green-600"
        }`}
      >
        {(report.probability * 100).toFixed(2)}%
      </h3>
    </div>

    {/* DATE */}
    <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
      <CalendarDays size={18} className="text-gray-500" />
      <div>
        <p className="text-xs text-gray-400">Date</p>
        <p className="text-sm font-medium text-gray-800">
          {new Date(report.created_at).toLocaleDateString()}
        </p>
      </div>
    </div>
  </div>

  {/* INSIGHTS */}
  {report.insights?.length > 0 && (
    <div className="mb-6 ml-2">
      <p className="text-base font-semibold text-gray-900 mb-2 flex items-center gap-2">
        💡 Insights
      </p>
      <ul className="space-y-2 text-base text-gray-700 leading-relaxed">
        {report.insights.map((i, idx) => (
          <li key={idx}>• {i}</li>
        ))}
      </ul>
    </div>
  )}

  {/* RECOMMENDATIONS */}
  {report.recommendations?.length > 0 && (
    <div className="mb-6 ml-2">
      <p className="text-base font-semibold text-gray-900 mb-2 flex items-center gap-2">
        🩺 Recommendations
      </p>
      <ul className="space-y-2 text-base text-gray-700 leading-relaxed">
        {report.recommendations.map((r, idx) => (
          <li key={idx}>• {r}</li>
        ))}
      </ul>
    </div>
  )}

{/* PATIENT DATA (COLLAPSIBLE) */}
<div className="border-t border-gray-100 pt-4 mt-4 ml-2">

  <button
    onClick={() => toggleCard(index)}
    className="text-sm font-medium text-blue-600 hover:underline"
  >
    {expandedCards[index] ? "Hide Patient Data" : "View Patient Data"}
  </button>

  {expandedCards[index] && (
    <div className="grid grid-cols-2 gap-2 text-sm mt-3">
      {Object.entries(report.input || {}).map(([key, value]) => (
        <div
          key={key}
          className="bg-gray-50 px-3 py-2 rounded-md flex justify-between hover:bg-gray-100 transition"
        >
          <span className="text-gray-500 capitalize">
            {key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
          </span>
          <span className="font-semibold text-gray-800">
            {value}
          </span>
        </div>
      ))}
    </div>
  )}
</div>
</div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Reports;