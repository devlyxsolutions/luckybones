import React from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from "react-icons/fa";

export default function ContactSection() {
  return (
    <section className="relative bg-gradient-to-br from-white via-gray-50 to-gray-100 py-36 overflow-hidden">
      {/* ===== Floating Cartoonish Blobs ===== */}
      <div className="absolute -top-48 -left-48 w-96 h-96 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-red-400 opacity-15 blur-3xl animate-blob"></div>
      <div className="absolute -bottom-48 -right-48 w-96 h-96 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-red-500 opacity-15 blur-3xl animate-blob animation-delay-2500"></div>
      <div className="absolute top-24 right-20 w-16 h-16 rounded-full bg-yellow-300 opacity-50 animate-bounce-slow"></div>
      <div className="absolute bottom-32 left-16 w-24 h-24 rounded-full bg-blue-300 opacity-50 animate-bounce-slow animation-delay-1500"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col lg:flex-row items-center gap-16">
        {/* ===== Left: Fun Premium Heading ===== */}
        <div className="lg:w-1/2 text-center lg:text-left">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
            Get in Touch <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-red-500">
              With Lucky Bones
            </span>
          </h2>
          <p className="text-gray-700 text-lg md:text-xl mb-8 max-w-md">
            Have questions or want to start a project? Our team is ready to provide <span className="font-semibold text-red-600">premium support</span> with a smile. Reach out today and let’s make magic happen!
          </p>

          {/* Contact Info Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="flex items-center gap-4 bg-white/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-red-500 text-white text-xl shadow-lg">
                <FaEnvelope />
              </div>
              <div>
                <p className="text-gray-900 font-semibold">Email</p>
                <p className="text-gray-600 text-sm">hello@luckybones.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 via-orange-500 to-yellow-500 text-white text-xl shadow-lg">
                <FaPhoneAlt />
              </div>
              <div>
                <p className="text-gray-900 font-semibold">Phone</p>
                <p className="text-gray-600 text-sm">+92 300 1234567</p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-white/70 backdrop-blur-xl p-4 rounded-2xl shadow-xl hover:scale-105 transition-transform cursor-pointer">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-green-400 via-teal-500 to-green-500 text-white text-xl shadow-lg">
                <FaMapMarkerAlt />
              </div>
              <div>
                <p className="text-gray-900 font-semibold">Address</p>
                <p className="text-gray-600 text-sm">Karachi, Pakistan</p>
              </div>
            </div>
          </div>
        </div>

        {/* ===== Right: Cartoonish Contact Form ===== */}
        <div className="lg:w-1/2 w-full">
          <form className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-2xl p-8 grid gap-6">
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-400 focus:outline-none transition-all"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-400 focus:outline-none transition-all"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              className="p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-400 focus:outline-none transition-all"
            />
            <button className="bg-gradient-to-r from-red-500 via-pink-500 to-red-500 text-white font-bold py-4 rounded-xl shadow-lg hover:scale-105 transition-transform">
              Send Message
            </button>
          </form>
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

          @keyframes bounce-slow {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-bounce-slow { animation: bounce-slow 2s infinite; }
        `}
      </style>
    </section>
  );
}
