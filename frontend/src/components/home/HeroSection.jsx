import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden py-10 md:py-14 lg:py-16 bg-gradient-to-r from-blue-50 via-white to-indigo-50">
      <div className="max-w-6xl mx-auto px-4 lg:px-10 flex flex-col md:flex-row items-center justify-between gap-10">
        {/* Left Content */}
        <div className="flex-1 text-center md:text-left">
          {/* Badge */}
          <p className="inline-block px-4 py-1 text-sm font-semibold text-blue-700 bg-blue-100 rounded-full">
            AI Preventive Healthcare Platform
          </p>

          {/* Heading */}
          <h1 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight text-gray-900">
            Predict Health Risks. <br />
            <span className="text-blue-600">
              Act Before It’s Late. <br />
            </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Instantly.
            </span>
          </h1>

          {/* Subtext */}
          <p className="mt-4 text-gray-600 max-w-md mx-auto md:mx-0 text-base md:text-lg leading-relaxed">
            MediSense helps hospitals and individuals detect early warning signs
            for{" "}
            <span className="font-semibold text-gray-900">
              Diabetes, Heart & Kidney Diseases
            </span>{" "}
            with urgency scoring and personalized advisory reports.
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center md:justify-start gap-4 mt-6">
            {/* Primary */}
            <Link
              to="/signup"
              className="group flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-full shadow-md hover:bg-blue-700 hover:shadow-lg transition-all duration-300 text-base"
            >
              Start Screening
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            {/* Secondary */}
            <Link
              to="/features"
              className="group flex items-center gap-2 px-6 py-3 bg-white border border-gray-300 text-gray-800 rounded-full shadow-sm hover:shadow-md hover:border-blue-500 hover:text-blue-600 transition-all duration-300 text-base"
            >
              View Features
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 relative flex justify-center md:justify-end">
          <img
            src="/heroImage.png"
            alt="MediSense Hero"
            className="w-full max-w-sm object-contain drop-shadow-xl"
          />
        </div>
      </div>

      {/* Background Blur Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-200/20 via-transparent to-indigo-200/20 blur-3xl" />
    </section>
  );
};

export default HeroSection;
