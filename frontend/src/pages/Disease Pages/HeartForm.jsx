import React, { useState } from "react";
import axios from "../../api/axios";
import toast from "react-hot-toast";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fields = [
  { name: "age", label: "How old are you?", type: "number", placeholder: "e.g. 45" },

  {
    name: "sex",
    label: "What is your gender?",
    type: "select",
    options: [
      { label: "Male", value: 1 },
      { label: "Female", value: 0 },
    ],
  },

  {
    name: "cp",
    label: "Type of chest pain",
    type: "select",
    options: [
      { label: "Typical Angina", value: 0 },
      { label: "Atypical Angina", value: 1 },
      { label: "Non-anginal Pain", value: 2 },
      { label: "Asymptomatic", value: 3 },
    ],
  },

  { name: "trestbps", label: "Resting blood pressure", type: "number", placeholder: "e.g. 120 mm Hg" },
  { name: "chol", label: "Cholesterol level", type: "number", placeholder: "e.g. 200 mg/dL" },

  {
    name: "fbs",
    label: "Fasting blood sugar > 120 mg/dL?",
    type: "select",
    options: [
      { label: "Yes", value: 1 },
      { label: "No", value: 0 },
    ],
  },

  {
    name: "restecg",
    label: "Resting ECG result",
    type: "select",
    options: [
      { label: "Normal", value: 0 },
      { label: "ST-T abnormality", value: 1 },
      { label: "Left ventricular hypertrophy", value: 2 },
    ],
  },

  { name: "thalach", label: "Maximum heart rate achieved", type: "number", placeholder: "e.g. 150" },

  {
    name: "exang",
    label: "Exercise-induced angina?",
    type: "select",
    options: [
      { label: "Yes", value: 1 },
      { label: "No", value: 0 },
    ],
  },

  { name: "oldpeak", label: "ST depression (oldpeak)", type: "number", placeholder: "e.g. 1.5" },

  {
    name: "slope",
    label: "Slope of peak exercise ST segment",
    type: "select",
    options: [
      { label: "Upsloping", value: 0 },
      { label: "Flat", value: 1 },
      { label: "Downsloping", value: 2 },
    ],
  },

  {
    name: "ca",
    label: "Number of major vessels (0–3)",
    type: "select",
    options: [
      { label: "0", value: 0 },
      { label: "1", value: 1 },
      { label: "2", value: 2 },
      { label: "3", value: 3 },
    ],
  },

  {
    name: "thal",
    label: "Thalassemia type",
    type: "select",
    options: [
      { label: "Normal", value: 1 },
      { label: "Fixed Defect", value: 2 },
      { label: "Reversible Defect", value: 3 },
    ],
  },
];

const HeartForm = () => {
  const [formData, setFormData] = useState(
    Object.fromEntries(
      fields.map((f) => [
        f.name,
        f.type === "select" ? f.options[0].value : ""
      ])
    )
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

      const res = await axios.post("/predict/heart", payload);

      setResult(res.data);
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
      <div className="mb-10 text-center relative">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow text-gray-700 transition"
        >
          <ChevronLeft size={24} />
          <span className="text-lg font-medium">Back</span>
        </button>
        <h1 className="text-4xl font-bold text-gray-900">
          Heart Disease Assessment
        </h1>
        <p className="text-lg text-gray-500 mt-2">
          Enter your medical details to evaluate heart disease risk
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* FORM */}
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

                  {field.type === "select" ? (
                    <div className="relative">
                      <select
                        name={field.name}
                        value={formData[field.name]}
                        onChange={handleChange}
                        className="appearance-none w-full px-4 py-3 pr-10 text-base rounded-lg border border-gray-200 
                        focus:outline-none focus:ring-2 focus:ring-gray-300"
                      >
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      {/* Custom dropdown arrow */}
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
                        ▾
                      </span>
                    </div>
                  ) : (
                    <input
                      type="number"
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleChange}
                      className="w-full px-4 py-3 text-base rounded-lg border border-gray-200 
                      focus:outline-none focus:ring-2 focus:ring-gray-300"
                      placeholder={field.placeholder}
                      min={0}
                      step="any"
                      required
                    />
                  )}
                </div>
              ))}
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-lg text-lg font-semibold transition 
              ${loading
                  ? "bg-gray-400 text-white cursor-not-allowed"
                  : "bg-gray-900 text-white hover:bg-gray-800"
                }`}
            >
              {loading ? "Predicting..." : "Run Assessment"}
            </button>
          </form>
        </div>

        {/* RESULT */}
        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col justify-center">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Result
          </h2>

          {!result ? (
            <p className="text-gray-500">
              Your prediction result will appear here.
            </p>
          ) : (
            <div className="space-y-4">

              {/* Risk */}
              <div className={`text-center py-4 rounded-xl font-bold text-lg
      ${result.risk === "High"
                  ? "bg-red-50 text-red-600"
                  : result.risk === "Moderate"
                    ? "bg-yellow-50 text-yellow-600"
                    : "bg-green-50 text-green-600"
                }`}>
                {result.risk} Risk of Heart Disease
              </div>

              {/* Probability */}
              <div className="text-gray-700 text-center">
                Probability: {(result.probability * 100).toFixed(2)}%
              </div>

              {/* Insights */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Insights</h3>
                <ul className="list-disc list-inside text-gray-600">
                  {result.insights.map((i, idx) => (
                    <li key={idx}>{i}</li>
                  ))}
                </ul>
              </div>

              {/* Recommendations */}
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Recommendations</h3>
                <ul className="list-disc list-inside text-gray-600">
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

export default HeartForm;