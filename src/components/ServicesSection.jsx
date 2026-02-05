import React from "react";
import { FaCode, FaShoppingCart, FaWordpress, FaRedo, FaSearch, FaTools } from "react-icons/fa";

export default function ServicesSection() {
  const services = [
    {
      icon: <FaCode />,
      title: "Web Design & Development",
      description: "Create modern, scalable, and fast websites tailored to your business needs.",
      gradient: "from-red-500 via-pink-500 to-red-500",
    },
    {
      icon: <FaShoppingCart />,
      title: "E-Commerce Websites",
      description: "Custom online stores designed to boost sales and provide seamless shopping experiences.",
      gradient: "from-yellow-400 via-orange-500 to-yellow-500",
    },
    {
      icon: <FaWordpress />,
      title: "WordPress / CMS Websites",
      description: "Flexible CMS solutions that make content management simple and powerful.",
      gradient: "from-purple-500 via-indigo-500 to-purple-500",
    },
    {
      icon: <FaRedo />,
      title: "Website Redesign",
      description: "Revamp your website with modern design and enhanced performance.",
      gradient: "from-green-400 via-teal-500 to-green-500",
    },
    {
      icon: <FaSearch />,
      title: "SEO & Performance Optimisation",
      description: "Improve visibility, rankings, and site speed to grow your online presence.",
      gradient: "from-blue-500 via-cyan-500 to-blue-400",
    },
    {
      icon: <FaTools />,
      title: "Website Maintenance & Support",
      description: "Reliable maintenance and support to keep your website secure and up-to-date.",
      gradient: "from-pink-500 via-red-500 to-pink-600",
    },
  ];

  return (
    <section className="relative bg-white py-28">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* ===== Premium Section Title ===== */}
        <div className="relative inline-block mb-8">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 relative z-10">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-red-500">Premium Services</span>
          </h2>
          <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 rounded-full bg-gradient-to-r from-red-600 via-pink-500 to-red-500 opacity-70 blur-sm"></div>
        </div>

        {/* Stylish Subheading */}
        <p className="text-gray-600 max-w-2xl mx-auto mb-16 text-lg md:text-xl relative z-10">
          We craft <span className="font-semibold text-red-600">high-quality digital solutions</span> tailored to your brand.
          <span className="block mt-2 text-gray-400 italic tracking-wider">
            Designed to impress, built to convert.
          </span>
        </p>

        {/* ===== Services Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="relative group bg-white shadow-xl rounded-3xl p-8 overflow-hidden cursor-pointer transition-transform transform hover:-translate-y-3 hover:shadow-2xl"
            >
              {/* Floating gradient shape */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-40 bg-gradient-to-r ${service.gradient} animate-blob`}></div>

              {/* Icon */}
              <div className={`w-16 h-16 flex items-center justify-center rounded-full bg-gradient-to-r ${service.gradient} text-white text-2xl mb-6 transition-transform duration-500 group-hover:scale-110`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 text-base md:text-lg">
                {service.description}
              </p>

              {/* Animated Arrow */}
              <div className="absolute bottom-6 right-6 text-red-500 text-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                →
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Optional: Blob animation keyframes */}
      <style>
        {`
          @keyframes blob {
            0%, 100% { transform: translate(0px, 0px) scale(1); }
            33% { transform: translate(10px, -10px) scale(1.05); }
            66% { transform: translate(-10px, 10px) scale(0.95); }
          }
          .animate-blob {
            animation: blob 8s infinite;
          }
        `}
      </style>
    </section>
  );
}
