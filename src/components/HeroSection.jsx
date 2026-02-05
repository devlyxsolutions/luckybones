import React from "react";
import heroimg from "../assets/hro1.png";

export default function HeroSection() {
  const stats = [
    { label: "Projects Completed", value: "150+" },
    { label: "Happy Clients", value: "120+" },
    { label: "Awards Won", value: "15+" },
    { label: "Years Experience", value: "5+" },
  ];

  return (
    <section className="relative bg-gradient-to-b from-white via-gray-100 to-white overflow-hidden">
      {/* ===== Hero Content ===== */}
      <div className="max-w-7xl mx-auto px-6 md:flex md:items-start md:justify-between gap-12 mt-4 pt-20 md:pt-24 relative">
        
        {/* ===== Left Content ===== */}
        <div className="md:w-1/2 space-y-8 mt-8 md:mt-10 z-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            We Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-red-500">
              Premium Websites
            </span>{" "}
            that Convert Visitors into Customers
          </h1>
          <p className="text-gray-700 text-lg md:text-xl">
            Lucky Bones Web Design provides expert web design & development services
            to make your brand stand out online. Stunning designs that impress & convert.
          </p>
          <div className="flex flex-wrap gap-4 mt-6">
            <button className="bg-red-600 text-white px-7 py-3 rounded-full font-semibold hover:bg-red-700 transition shadow-xl transform hover:-translate-y-1 hover:scale-105">
              Get Free Quote
            </button>
            <button className="bg-white border border-gray-300 text-gray-900 px-7 py-3 rounded-full font-semibold hover:bg-gray-50 transition shadow transform hover:-translate-y-1 hover:scale-105">
              Learn More
            </button>
          </div>
        </div>

        {/* ===== Right Hero Image ===== */}
        <div className="md:w-1/2 mt-10 md:mt-0 relative flex justify-center">
          {/* Floating Blobs */}
          <div className="absolute -top-12 -left-12 w-40 h-40 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute -bottom-16 -right-16 w-72 h-72 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>

          <img
            src={heroimg}
            alt="Hero"
            className="rounded-3xl w-full max-w-md md:max-w-lg "
          />
        </div>
      </div>

      {/* ===== Stats Bar Overlapping Hero ===== */}
      <div className="relative -mt-20 md:-mt-32 z-20">
        <div className="max-w-9xl mx-auto px-6 bg-gradient-to-r from-red-600 via-pink-500 to-red-500 py-4  grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`space-y-2 ${
                index !== stats.length - 1 ? "border-r border-white/30 md:border-r" : ""
              } transition transform hover:scale-105`}
            >
              <p className="text-3xl md:text-4xl font-extrabold">{stat.value}</p>
              <p className="font-medium text-sm md:text-base">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
