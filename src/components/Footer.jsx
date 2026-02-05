import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  const socialIcons = [
    { icon: <FaFacebookF />, link: "#" },
    { icon: <FaTwitter />, link: "#" },
    { icon: <FaLinkedinIn />, link: "#" },
    { icon: <FaInstagram />, link: "#" },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-red-700 via-pink-600 to-red-500 text-white overflow-hidden py-24">
      {/* Floating Blobs */}
      <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 opacity-20 blur-3xl animate-blob"></div>
      <div className="absolute -bottom-32 -right-32 w-72 h-72 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-yellow-400 opacity-20 blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-10 right-20 w-16 h-16 rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-red-400 opacity-30 animate-bounce-slow"></div>
      <div className="absolute bottom-10 left-16 w-12 h-12 rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-red-400 opacity-30 animate-bounce-slow animation-delay-1500"></div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row md:justify-between gap-12">
        {/* Left Section: Brand + Copy */}
        <div className="md:w-1/3">
          <h3 className="text-2xl md:text-3xl font-extrabold mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-white">
              Lucky Bones
            </span>
          </h3>
          <p className="text-white/80 text-lg">
            Premium digital solutions that empower businesses, elevate brands, and create online experiences that convert.
          </p>
        </div>

        {/* Middle Section: Quick Links */}
        <div className="md:w-1/3 flex flex-col md:flex-row justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold mb-4">Company</h4>
            <ul className="space-y-2">
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("About Us page not available yet")}
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("Services page not available yet")}
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("Portfolio page not available yet")}
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("Contact page not available yet")}
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("Blog page not available yet")}
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("FAQs page not available yet")}
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  className="hover:text-yellow-300 transition-colors focus:outline-none"
                  onClick={() => alert("Privacy Policy page not available yet")}
                >
                  Privacy Policy
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Right Section: Social & CTA */}
        <div className="md:w-1/3 flex flex-col items-start gap-6">
          <h4 className="text-lg font-bold mb-2">Follow Us</h4>
          <div className="flex gap-4 text-white text-xl">
            {socialIcons.map((item, index) => (
              <button
                key={index}
                onClick={() => alert("Social link not available yet")}
                className="p-3 bg-white/10 rounded-full hover:bg-white/30 transition-colors focus:outline-none"
              >
                {item.icon}
              </button>
            ))}
          </div>

          <button className="mt-4 bg-gradient-to-r from-yellow-400 via-pink-500 to-red-400 text-white font-bold px-6 py-3 rounded-3xl shadow-2xl hover:scale-105 hover:shadow-3xl transition-transform">
            Request Consultation
          </button>
        </div>
      </div>

      {/* Bottom Copy */}
      <div className="mt-16 text-center text-white/60 text-sm">
        &copy; {new Date().getFullYear()} Lucky Bones. All rights reserved.
      </div>

      {/* Animations */}
      <style>
        {`
          @keyframes blob {
            0%,100% { transform: translate(0px,0px) scale(1); }
            25% { transform: translate(15px,-10px) scale(1.05); }
            50% { transform: translate(-10px,15px) scale(0.95); }
            75% { transform: translate(5px,-15px) scale(1.03); }
          }
          .animate-blob { animation: blob 12s infinite; }
          .animation-delay-2000 { animation-delay:2s; }

          @keyframes bounce-slow {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-bounce-slow { animation: bounce-slow 2s infinite; }
        `}
      </style>
    </footer>
  );
}
