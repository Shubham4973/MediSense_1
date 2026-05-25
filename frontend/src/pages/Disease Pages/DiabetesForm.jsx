import React, { useState } from "react";
import axios from "../../api/axios";
import toast from "react-hot-toast";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fields = [
  { name: "pregnancies", label: "How many times have you been pregnant?" ,placeholder: "e.g. 2" },
  { name: "glucose", label: "What is your glucose level?" ,placeholder: "e.g. 120" },
  { name: "bloodPressure", label: "What is your blood pressure?" ,placeholder: "e.g. 80" },
  { name: "skinThickness", label: "What is your skin thickness?" ,placeholder: "e.g. 20" },
  { name: "insulin", label: "What is your insulin level?" ,placeholder: "e.g. 100" },
  { name: "bmi", label: "What is your BMI?" ,placeholder: "e.g. 25" },
  { name: "diabetesPedigree", label: "What is your diabetes pedigree function?" ,placeholder: "e.g. 0.5" },
  { name: "age", label: "How old are you?" ,placeholder: "e.g. 30" },
];

const DiabetesForm = () => {
  const [formData, setFormData] = useState(
    Object.fromEntries(fields.map((f) => [f.name, ""]))
  );
  const navigate = useNavigate();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {};
      fields.forEach((f) => {
        payload[f.name] = Number(formData[f.name]);
      });

      const res = await axios.post("/predict/diabetes", payload);
      setResult(res.data);

      setFormData(Object.fromEntries(fields.map((f) => [f.name, ""])));

      toast.success("Prediction completed");
    } catch {
      toast.error("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 lg:px-12 py-8">

      {/* Header */}
      <div className="mb-10 center text-center relative">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow text-gray-700 transition"
        >
          <ChevronLeft size={24} />
          <span className="text-lg font-medium">Back</span>
        </button>
        <h1 className="text-4xl font-bold text-gray-900">
          Diabetes Risk Assessment
        </h1>
        <p className="text-lg text-gray-500 mt-2">
          Fill in the patient’s medical details to predict diabetes probability
        </p>
      </div>

      {/* Layout */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* LEFT → FORM */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-8">

          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            Patient Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-8">

            <div className="grid sm:grid-cols-2 gap-6">
              {fields.map((field) => (
                <div key={field.name}>
                  <label className="block text-base font-medium text-gray-700 mb-2">
                    {field.label}
                  </label>

                  <input
                    type="number"
                    name={field.name}
                    value={formData[field.name]}
                    onChange={handleChange}
                    className="w-full px-4 py-3 text-base rounded-lg border border-gray-200 
                    focus:outline-none focus:ring-2 focus:ring-gray-300 
                    focus:border-gray-400 transition"
                    placeholder={field.placeholder}
                    required
                  />
                </div>
              ))}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-lg font-semibold transition 
              ${
                loading
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              {loading ? "Predicting..." : "Run Assessment"}
            </button>
          </form>
        </div>

        {/* RIGHT → RESULT PANEL */}
<div className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm">

  <h2 className="text-xl font-semibold text-gray-800 mb-6">
    Result
  </h2>

  {!result ? (
    <p className="text-gray-500 text-base">
      Your prediction result will appear here after submission.
    </p>
  ) : (
    <div className="space-y-6">

      {/* HEADER (same as report card) */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900">
          Diabetes Report
        </h3>

        <span
          className={`px-4 py-1.5 rounded-full text-sm font-semibold
          ${
            result.risk === "High"
              ? "bg-red-100 text-red-700"
              : result.risk === "Moderate"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {result.risk} Risk
        </span>
      </div>

      {/* KPI BLOCK */}
      <div className="bg-gray-50 rounded-xl p-5">
        <p className="text-sm text-gray-500 mb-1">Risk Probability</p>

        <h3
          className={`text-3xl font-bold
          ${
            result.risk === "High"
              ? "text-red-600"
              : result.risk === "Moderate"
              ? "text-yellow-600"
              : "text-green-600"
          }`}
        >
          {(result.probability * 100).toFixed(2)}%
        </h3>
      </div>

      {/* DIVIDER */}
      <div className="border-t border-gray-200" />

      {/* INSIGHTS */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-2">
          Insights
        </h3>
        <ul className="list-disc ml-5 space-y-2 text-base text-gray-700">
          {result.insights.map((i, idx) => (
            <li key={idx}>{i}</li>
          ))}
        </ul>
      </div>

      {/* RECOMMENDATIONS */}
      <div>
        <h3 className="text-base font-semibold text-gray-900 mb-2">
          Recommendations
        </h3>
        <ul className="list-disc ml-5 space-y-2 text-base text-gray-700">
          {result.recommendations.map((r, idx) => (
            <li key={idx}>{r}</li>
          ))}
        </ul>
      </div>

    </div>
  )}
</div>
      </div>
    </div>
  );
};

export default DiabetesForm;
