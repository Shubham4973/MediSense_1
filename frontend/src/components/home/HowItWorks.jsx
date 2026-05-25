import React from "react";
import { ClipboardList, Bot, FileText } from "lucide-react";

const HowItWorks = () => {
  const steps = [
    {
      step: "Step 1",
      title: "Enter Patient Details",
      desc: "Provide key health metrics such as age, BP, glucose levels, and other relevent clinical inputs.",
      icon: ClipboardList,
    },
    {
      step: "Step 2",
      title: "AI Risk Prediction",
      desc: "Our machine learning models instantly analyze patterns and predict disease risk levels.",
      icon: Bot,
    },
    {
      step: "Step 3",
      title: "Urgency + Advisory Report",
      desc: "Receive urgency alerts along with personalized preventive guidance and reports.",
      icon: FileText,
    },
  ];

  return (
    <section className="mb-10 px-6 md:px-10 ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          How{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            MediSense
          </span>{" "}
          Works
        </h2>

        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          A seamless 3-step workflow designed to predict risks, assess urgency,
          and enable early preventive action.
        </p>

        {/* Steps */}
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                  group relative rounded-3xl p-10
                bg-white/80 backdrop-blur-xl
                border border-gray-200
                shadow-md
                hover:shadow-2xl hover:-translate-y-3
                hover:border-blue-300
                transition-all duration-500
                "
              >
                {/* Icon Badge */}
                <div
                  className="w-16 h-16 mx-auto flex items-center justify-center
                  rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500
                  text-white shadow-lg
                  group-hover:scale-110 transition duration-300
                  "
                >
                  <Icon size={30} />
                </div>

                {/* Step Label */}
                <p className="mt-8 text-sm font-semibold text-blue-600 uppercase tracking-wide">
                  {item.step}
                </p>

                {/* Title */}
                <h3 className="mt-3 text-2xl font-bold text-gray-900">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                  {item.desc}
                </p>

                {/* Soft Glow Hover */}
                <div
                  className="
                    absolute inset-0 rounded-3xl
                    opacity-0 group-hover:opacity-100
                    transition duration-500
                    bg-gradient-to-r from-blue-500/5 to-indigo-500/5
                  "
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
