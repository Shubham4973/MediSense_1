import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import {
  Activity,
  ShieldAlert,
  FileText,
  CalendarCheck,
} from "lucide-react";

const StatsOverview = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await axios.get("/predict/my-reports");
        const reports = res.data;

        const total = reports.length;

        const highRisk = reports.filter(
          (r) => r.risk === "High"
        ).length;

        const reportsGenerated = reports.length;

        const lastDate =
          reports.length > 0
            ? new Date(reports[0].created_at).toLocaleDateString()
            : "N/A";

        setStats([
          {
            title: "Total Screenings",
            value: total,
            icon: Activity,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            title: "High Risk Alerts",
            value: highRisk,
            icon: ShieldAlert,
            color: "text-red-600",
            bg: "bg-red-50",
          },
          {
            title: "Reports Generated",
            value: reportsGenerated,
            icon: FileText,
            color: "text-indigo-600",
            bg: "bg-indigo-50",
          },
          {
            title: "Last Screening",
            value: lastDate,
            icon: CalendarCheck,
            color: "text-green-600",
            bg: "bg-green-50",
          },
        ]);
      } catch (err) {
        console.error(err);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="mt-12">
      <h2 className="text-3xl font-semibold">Dashboard Overview</h2>

      <div className="grid gap-6 mt-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="rounded-3xl bg-white border border-gray-200 shadow-sm hover:shadow-lg transition p-6 flex items-center gap-4"
            >
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-2xl ${item.bg}`}
              >
                <Icon size={26} className={item.color} />
              </div>

              <div>
                <p className="text-sm text-gray-500">{item.title}</p>
                <h3 className="text-2xl font-extrabold text-gray-900">
                  {item.value}
                </h3>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default StatsOverview;