import React from "react";
import { Bot, ShieldAlert, FileText } from "lucide-react";

const Features = () => {
  const features = [
    {
      title: "AI Disease Prediction",
      desc: "Estimate early risk for diabetes, heart disease, and kidney conditions using advanced ML screening.",
      icon: <Bot className="w-10 h-10" />,
    },
    {
      title: "Urgency Level Alerts",
      desc: "Automatically classify patients into Low, Moderate, or High urgency for faster clinical decisions.",
      icon: <ShieldAlert className="w-10 h-10" />,
    },
    {
      title: "Personalized Health Guidance",
      desc: "Receive lifestyle recommendations and advisory reports tailored to your unique risk profile.",
      icon: <FileText className="w-10 h-10" />,
    },
  ];

  return (
    <section className="py-20 md:py-28 px-6 md:px-10 ">
      <div className="max-w-7xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight">
          Why Choose{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            MediSense?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="mt-6 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          MediSense is not just a prediction tool — it’s a complete{" "}
          <span className="font-semibold text-gray-900">
            AI-powered screening & advisory platform
          </span>{" "}
          built for smarter preventive healthcare.
        </p>

        {/* Feature Cards */}
        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {features.map((item, index) => (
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
              {/* Icon */}
              <div
                className="
                  w-16 h-16 mx-auto flex items-center justify-center
                  rounded-2xl
                  bg-gradient-to-tr from-blue-600 to-indigo-500
                  text-white shadow-lg
                  group-hover:scale-110 transition duration-300
                "
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="mt-8 text-2xl font-bold text-gray-900">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-4 text-lg text-gray-600 leading-relaxed">
                {item.desc}
              </p>

              {/* Soft Glow */}
              <div
                className="
                  absolute inset-0 rounded-3xl
                  opacity-0 group-hover:opacity-100
                  transition duration-500
                  bg-gradient-to-r from-blue-500/5 to-indigo-500/5
                "
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
