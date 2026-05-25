import React, { useState } from "react";
import axios from "../../api/axios";
import toast from "react-hot-toast";
import { ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fields = [
  { name: "age", label: "How old are you?", type: "number", placeholder: "e.g. 45" },

  {
    name: "gender",
    label: "What is your gender?",
    type: "select",
    options: [
      { label: "Male", value: 1 },
      { label: "Female", value: 0 },
    ],
  },

  { name: "total_bilirubin", label: "What is your total bilirubin level?", type: "number", placeholder: "e.g. 1.2" },
  { name: "direct_bilirubin", label: "What is your direct bilirubin level?", type: "number", placeholder: "e.g. 0.3" },
  { name: "alkaline_phosphotase", label: "Alkaline phosphotase level?", type: "number", placeholder: "e.g. 200" },
  { name: "alamine_aminotransferase", label: "Alamine aminotransferase level?", type: "number", placeholder: "e.g. 30" },
  { name: "aspartate_aminotransferase", label: "Aspartate aminotransferase level?", type: "number", placeholder: "e.g. 40" },
  { name: "total_proteins", label: "Total proteins level?", type: "number", placeholder: "e.g. 6.5" },
  { name: "albumin", label: "Albumin level?", type: "number", placeholder: "e.g. 3.5" },
  { name: "albumin_globulin_ratio", label: "Albumin/Globulin ratio?", type: "number", placeholder: "e.g. 1.2" },
];

const LiverForm = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(
    Object.fromEntries(
      fields.map((f) => [
        f.name,
        f.type === "select" ? f.options[0].value : ""
      ])
    )
  );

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

      // ⚠️ FIX THIS IF NEEDED
      const res = await axios.post("/predict/kidney", payload);

      setResult(res.data.status);
      toast.success("Prediction completed!");
    } catch {
      toast.error("Prediction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen px-6 lg:px-12 py-8">

      {/* HEADER */}
      <div className="mb-10 relative text-center">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm hover:bg-gray-50 hover:shadow text-gray-700 transition"
        >
          <ChevronLeft size={24} />
          <span className="text-lg font-medium">Back</span>
        </button>

        <h1 className="text-4xl font-bold text-gray-900">
          Liver Disease Assessment
        </h1>
        <p className="text-lg text-gray-500 mt-2">
          Enter your medical details to evaluate liver health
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
                        className="appearance-none w-full px-4 py-3 pr-12 text-base rounded-lg border border-gray-200 
                        focus:outline-none focus:ring-2 focus:ring-gray-300 hover:border-gray-300 transition"
                      >
                        {field.options.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      {/* Better aligned arrow */}
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none text-sm">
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
                      focus:outline-none focus:ring-2 focus:ring-gray-300 hover:border-gray-300 transition"
                      placeholder={field.placeholder}
                      min={0}
                      step="any"
                      required
                    />
                  )}
                </div>
              ))}
            </div>

            {/* BUTTON */}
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

        {/* RESULT PANEL */}
        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col justify-center">

          <h2 className="text-xl font-semibold text-gray-800 mb-4">
            Result
          </h2>

          {!result ? (
            <p className="text-gray-500">
              Your prediction result will appear here.
            </p>
          ) : (
            <div className="mt-4">
              <div
                className={`text-center py-6 rounded-xl text-xl font-bold ${result === "Positive"
                    ? "bg-red-50 text-red-600"
                    : "bg-green-50 text-green-600"
                  }`}
              >
                {result === "Positive"
                  ? "High Risk of Liver Disease"
                  : "Low Risk of Liver Disease"}
              </div>

              <p className="text-sm text-gray-500 mt-4 text-center">
                This prediction is based on your inputs.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LiverForm;