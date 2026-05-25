import React from "react";
import { TriangleAlert, HeartPulse, Apple } from "lucide-react";

const InsightsPanel = () => {
  return (
    <section className="mt-14 grid gap-8 lg:grid-cols-2 mb-10">
      {/* Urgency Alerts */}
      <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-5">
          <TriangleAlert className="text-red-600" size={26} />
          <h2 className="text-xl font-bold text-gray-900">Urgency Alerts</h2>
        </div>

        <div className="space-y-4">
          <div className="p-5 rounded-2xl bg-red-50 border border-red-200">
            <p className="font-semibold text-red-700">High Urgency Detected</p>
            <p className="text-sm text-gray-600 mt-1">
              Kidney risk score is high. Please consult a healthcare
              professional soon.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-yellow-50 border border-yellow-200">
            <p className="font-semibold text-yellow-700">
              Moderate Risk Warning
            </p>
            <p className="text-sm text-gray-600 mt-1">
              Diabetes screening indicates moderate risk. Lifestyle improvements
              recommended.
            </p>
          </div>
        </div>
      </div>

      {/* Health Tips */}
      <div className="rounded-3xl bg-white border border-gray-200 shadow-sm p-8">
        <div className="flex items-center gap-3 mb-5">
          <HeartPulse className="text-blue-600" size={26} />
          <h2 className="text-xl font-bold text-gray-900">
            Preventive Health Tips
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex gap-3 items-start p-4 rounded-2xl bg-blue-50">
            <Apple className="text-green-600 mt-1" size={22} />
            <p className="text-gray-700 text-sm leading-relaxed">
              Maintain a balanced diet with reduced sugar intake for better
              glucose control.
            </p>
          </div>

          <div className="flex gap-3 items-start p-4 rounded-2xl bg-indigo-50">
            <Apple className="text-indigo-600 mt-1" size={22} />
            <p className="text-gray-700 text-sm leading-relaxed">
              Engage in at least 30 minutes of walking daily to support heart
              health.
            </p>
          </div>

          <div className="flex gap-3 items-start p-4 rounded-2xl bg-green-50">
            <Apple className="text-green-700 mt-1" size={22} />
            <p className="text-gray-700 text-sm leading-relaxed">
              Stay hydrated and monitor blood pressure regularly for kidney
              wellness.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsightsPanel;
