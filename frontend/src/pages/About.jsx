import React from "react";
import shubham from "/shubham.jpg";
import saniya from "/saniya.jpg";
import ritikesh from "/ritikesh.jpg";

const teamMembers = [
  {
    name: "Shubham Choudhary",
    role: "Backend Developer",
    img: shubham,
  },
  {
    name: "Saniya",
    role: "Backend Developer",
    img: saniya,
  },
  {
    name: "Ritikesh Singh",
    role: "Frontend Developer",
    img: ritikesh,
  },
  {
    name: "Sudhanshu Kumar",
    role: "UI/UX Designer",
    img: "https://via.placeholder.com/150",
  },
];

const mentor = [
  {
    name: "Mr. Akshay Bera",
    role: "Assistant Professor (Information Technology)",
    img: "https://via.placeholder.com/150",
  },
];

const About = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-blue-50 to-white text-gray-800">
      {/* Intro Section */}
      <div className="max-w-5xl mx-auto text-center px-6 md:px-12 py-24">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-700 via-blue-600 to-indigo-500 bg-clip-text text-transparent mb-6">
          About MediSense
        </h1>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-3xl mx-auto">
          <strong>MediSense</strong> is a smart health risk screening and
          advisory system developed as a final-year project. Our goal is to
          support early awareness of conditions such as{" "}
          <span className="font-semibold text-indigo-700">
            Diabetes, Heart Disease, and Kidney Disorders
          </span>{" "}
          through machine learning–based prediction and urgency-level guidance.
        </p>

        <p className="text-sm text-gray-500 mt-4">
          *MediSense is designed for educational and preventive support purposes
          only and is not a substitute for professional medical diagnosis.
        </p>
      </div>

      {/* Vision & Mission */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6 md:px-16 mb-24">
        <div className="p-8 rounded-2xl shadow-lg bg-white/70 backdrop-blur-md hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
            Our Vision
          </h2>
          <p className="text-gray-700 leading-relaxed">
            To create accessible and intelligent healthcare support tools that
            help individuals understand potential health risks early and take
            timely preventive action.
          </p>
        </div>

        <div className="p-8 rounded-2xl shadow-lg bg-white/70 backdrop-blur-md hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-indigo-700 mb-4">
            Our Mission
          </h2>
          <p className="text-gray-700 leading-relaxed">
            To combine machine learning, urgency assessment, and lifestyle
            advisory reporting into one unified platform that promotes proactive
            health monitoring and awareness.
          </p>
        </div>
      </div>

      {/* Mentor Section */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <h2 className="text-3xl font-semibold text-gray-800 mb-12">
          Guided By
        </h2>

        {mentor.map((person, idx) => (
          <div
            key={idx}
            className="inline-block bg-white/70 backdrop-blur-md shadow-lg p-8 rounded-2xl hover:shadow-xl transition-all duration-300"
          >
            <img
              src={person.img}
              alt={person.name}
              className="w-32 h-32 rounded-full mx-auto object-contain shadow-md mb-4"
            />
            <h3 className="font-semibold text-gray-900 text-lg">
              {person.name}
            </h3>
            <p className="text-gray-600 text-sm">{person.role}</p>
          </div>
        ))}
      </div>

      {/* Meet the Team */}
      <div className="max-w-6xl mx-auto text-center mb-24 px-6">
        <h2 className="text-3xl font-semibold text-gray-800 mb-10">
          Meet the Team
        </h2>

        <p className="text-lg text-gray-700 mb-12 max-w-3xl mx-auto">
          MediSense is built by a team of final-year students working together
          across development, machine learning, and user experience design to
          deliver a complete healthcare screening platform.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="group relative bg-white/70 backdrop-blur-md p-6 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <img
                src={member.img}
                alt={member.name}
                className="w-28 h-28 rounded-full object-cover mx-auto mb-4 border-4 border-indigo-100 group-hover:border-indigo-400 transition"
              />

              <h3 className="font-semibold text-gray-900 text-lg">
                {member.name}
              </h3>
              <p className="text-gray-600 text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Outro */}
      <div className="max-w-4xl mx-auto text-center pb-24 px-6">
        <p className="text-gray-700 text-lg sm:text-xl leading-relaxed font-medium">
          <strong>MediSense</strong> represents our effort to apply technology
          responsibly in healthcare — focusing on early screening, urgency
          awareness, and preventive lifestyle guidance for better health
          outcomes.
        </p>
      </div>
    </section>
  );
};

export default About;
