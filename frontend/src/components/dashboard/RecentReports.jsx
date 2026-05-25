import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "../../api/axios"; 

const RecentReports = () => {
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const res = await axios.get("/predict/my-reports");

        // filter latest 5
        setReports(res.data.slice(0, 5));
      } catch (err) {
        console.error(err);
      }
    };

    fetchReports();
  }, []);

  const getUrgency = (risk) => {
    if (risk === "High") return "High";
    if (risk === "Moderate") return "Moderate";
    return "Low";
  };

  return (
    <section className="mt-14">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold text-gray-900">
          Recent Reports
        </h2>

        <button
          onClick={() => navigate("/reports")}
          className="text-blue-600 font-semibold hover:underline"
        >
          View All
        </button>
      </div>

      <div className="mt-8 overflow-x-auto rounded-3xl border border-gray-200 shadow-sm bg-white">
        <table className="w-full text-left">
          <thead className="bg-gray-50 text-gray-600 text-md">
            <tr>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Disease</th>
              <th className="px-6 py-4">Risk Level</th>
              <th className="px-6 py-4">Urgency</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report, index) => (
              <tr key={index} className="border-t hover:bg-gray-50 transition">
                <td className="px-6 py-4 text-gray-700">
                  {new Date(report.created_at).toLocaleDateString()}
                </td>

                <td className="px-6 py-4 font-semibold text-gray-900 capitalize">
                  {report.type}
                </td>

                <td className="px-6 py-4">
                  <span className="px-3 py-1 rounded-full text-sm bg-blue-50 text-blue-700">
                    {report.risk || "Unknown"}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${
                      getUrgency(report.risk) === "High"
                        ? "bg-red-50 text-red-700"
                        : getUrgency(report.risk) === "Moderate"
                        ? "bg-yellow-50 text-yellow-700"
                        : "bg-green-50 text-green-700"
                    }`}
                  >
                    {getUrgency(report.risk)}
                  </span>
                </td>

                <td className="px-6 py-4">
                  <button
                    onClick={() => navigate("/reports")}
                    className="flex items-center gap-1 text-blue-600 font-semibold hover:underline"
                  >
                    View <ArrowRight size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default RecentReports;