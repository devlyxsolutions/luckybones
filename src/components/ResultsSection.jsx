import React from "react";
import { FaBolt, FaUsers, FaChartLine, FaExpand } from "react-icons/fa";

export default function ResultsSection() {
  const results = [
    {
      icon: <FaBolt />,
      title: "Faster Load Time",
      description: "Optimized websites that load quickly, keeping users engaged and reducing bounce rates.",
      gradient: "from-red-500 via-pink-500 to-red-500",
    },
    {
      icon: <FaUsers />,
      title: "Better User Experience",
      description: "Intuitive, modern designs that make your website enjoyable and easy to navigate.",
      gradient: "from-yellow-400 via-orange-500 to-yellow-500",
    },
    {
      icon: <FaChartLine />,
      title: "Higher Conversion Rate",
      description: "Websites designed to convert visitors into customers through strategic UX/UI and performance.",
      gradient: "from-purple-500 via-indigo-500 to-purple-500",
    },
    {
      icon: <FaExpand />,
      title: "Scalable & Future-Ready",
      description: "Built with clean, modular code so your site can grow and adapt with your business.",
      gradient: "from-green-400 via-teal-500 to-green-500",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-white via-gray-50 to-gray-100 py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        {/* ===== Premium Heading ===== */}
        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3 text-sm md:text-base">
          Measurable Results
        </p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 relative drop-shadow-lg">
          We don’t just build websites. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-red-500">
            We build online experiences
          </span>
        </h2>
        <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto mb-16">
          Our solutions are designed to help businesses <span className="font-semibold text-red-600">grow faster, engage better, and scale efficiently</span>, delivering tangible results and lasting value.
        </p>

        {/* ===== Results Cards ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {results.map((result, index) => (
            <div
              key={index}
              className={`relative group p-6 rounded-3xl backdrop-blur-md bg-white/30 border border-gray-200 shadow-xl cursor-pointer overflow-hidden transition-transform transform hover:scale-105 hover:shadow-2xl flex flex-col items-center text-center`}
              style={{
                animation: `floatCard ${6 + index}s ease-in-out infinite alternate`,
              }}
            >
              {/* Gradient Icon */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-br ${result.gradient} text-white text-2xl mb-6 shadow-lg`}
              >
                {result.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 group-hover:text-red-600 transition-colors duration-500">
                {result.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-base md:text-lg">
                {result.description}
              </p>

              {/* Gradient accent line */}
              <div className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-red-600 via-pink-500 to-red-500 opacity-30 blur-sm"></div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== Animations ===== */}
      <style>
        {`
          @keyframes blob {
            0%,100% { transform: translate(0px,0px) scale(1); }
            25% { transform: translate(15px,-10px) scale(1.05); }
            50% { transform: translate(-10px,15px) scale(0.95); }
            75% { transform: translate(5px,-15px) scale(1.03); }
          }
          .animate-blob { animation: blob 12s infinite; }
          .animation-delay-2500 { animation-delay:2.5s; }

          @keyframes floatCard {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </section>
  );
}
