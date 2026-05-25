import React from "react";
import {
  Stethoscope,
  FileText,
  CircleUserIcon,
  ArrowRight,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const ActionCards = () => {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Start New Screening",
      description:
        "Run AI-powered health assessments and risk analysis.",
      icon: Stethoscope,
      buttonText: "Start Screening",
      path: "/screening",

      accent: "blue",
      bg: "from-blue-50 to-cyan-50",
      iconBg: "bg-blue-600",
      button: "bg-blue-600 hover:bg-blue-700",
      glow: "bg-blue-200/50",
    },

    {
      title: "View Previous Reports",
      description:
        "Access previous screenings and medical insights.",
      icon: FileText,
      buttonText: "View Reports",
      path: "/reports",

      accent: "amber",
      bg: "from-amber-50 to-yellow-50",
      iconBg: "bg-amber-500",
      button: "bg-amber-500 hover:bg-amber-600",
      glow: "bg-amber-200/50",
    },

    {
      title: "Profile & Settings",
      description:
        "Manage your account information and preferences.",
      icon: CircleUserIcon,
      buttonText: "Manage Profile",
      path: "/profile",

      accent: "indigo",
      bg: "from-indigo-50 to-violet-50",
      iconBg: "bg-indigo-600",
      button: "bg-indigo-600 hover:bg-indigo-700",
      glow: "bg-indigo-200/50",
    },
  ];

  return (
    <section className="mt-8">

      <div className="grid gap-6 lg:grid-cols-3">

        {cards.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className={`
              relative overflow-hidden
              rounded-[30px]
              border border-gray-200
              bg-gradient-to-br ${card.bg}
              shadow-sm hover:shadow-lg
              hover:-translate-y-1
              transition-all duration-300`}
            >

              {/* GLOW */}
              <div
                className={`
                absolute -top-10 -right-10
                w-40 h-40 rounded-full blur-3xl
                ${card.glow}`}
              />

              {/* PATTERN */}
              <div
                className="
                absolute top-5 right-5
                grid grid-cols-4 gap-1.5 opacity-20"
              >
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-gray-400"
                  />
                ))}
              </div>

              {/* CONTENT */}
              <div className="relative z-10 p-7">

                {/* ICON */}
                <div
                  className={`
                  w-14 h-14 rounded-2xl
                  ${card.iconBg}
                  flex items-center justify-center
                  shadow-sm`}
                >
                  <Icon
                    size={26}
                    className="text-white"
                  />
                </div>

                {/* TITLE */}
                <h3
                  className="
                  mt-6 text-2xl font-bold
                  text-gray-900 tracking-tight"
                >
                  {card.title}
                </h3>

                {/* DESCRIPTION */}
                <p
                  className="
                  mt-3 text-gray-600
                  leading-relaxed text-[15px]"
                >
                  {card.description}
                </p>

                {/* BUTTON */}
                <button
                  onClick={() => navigate(card.path)}
                  className={`
                  mt-7 inline-flex items-center gap-2
                  px-5 py-2.5 rounded-xl
                  text-sm font-semibold text-white
                  transition cursor-pointer
                  ${card.button}`}
                >
                  {card.buttonText}

                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ActionCards;