import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

import diabetes from "../../assets/diabetes.png";
import heart from "../../assets/heart.png";
import kidney from "../../assets/kidney.png";

const DiseaseCards = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Diabetes Risk Screening",
      desc: "Access risk of Diabetes with glucose level,blood pressure,BMI,age and other relevent data",
      path: "/screening/diabetes",
      image: diabetes,
      color: "from-blue-600 to-indigo-500",
    },
    {
      title: "Heart Disease Screening",
      desc: "Access risk of Diabetes with Serum cholesterol, Maximum heart rate,age,sex and other relevent data",
      path: "/screening/heart",
      image: heart,
      color: "from-red-500 to-pink-500",
    },
    {
      title: "Kidney Disease Screening",
      desc: "Access risk of Diabetes with Serum cholesterol, Maximum heart rate,age,sex and other relevent data",
      path: "/screening/kidney",
      image: kidney,
      color: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <section className="mt-10">
      {/* Grid */}
      <div className="grid gap-8 md:grid-cols-3">
        {cards.map((card, index) => (
          <div
            key={index}
            className="
              rounded-3xl overflow-hidden
              border border-gray-200
              shadow-md hover:shadow-2xl
              hover:-translate-y-2
              transition-all duration-300
              bg-white
            "
          >
            {/* Top Header */}
            <div
              className={`
                px-6 py-7 flex items-center gap-4
                bg-gradient-to-r ${card.color}
              `}
            >
              {/* Disease Icon */}
              <div className="w-24 h-24 flex items-center justify-center rounded-2xl ">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-24 h-24 object-cover"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-extrabold text-white leading-snug">
                {card.title}
              </h3>
            </div>

            {/* Bottom CTA */}
            <div className="p-6 bg-gray-50">
              <button
                onClick={() => navigate(card.path)}
                className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-gradient-to-r from-blue-400 to to-blue-600 text-white font-semibold text-xlshadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 text-xl"
              >
                Start Screening
                <ArrowRight size={20} className="mt-0.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiseaseCards;
