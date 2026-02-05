import React from "react";

export default function CallToActionSection() {
  return (
    <section className="relative bg-gradient-to-br from-red-700 via-pink-600 to-red-500 py-24 overflow-hidden">
      {/* Floating Blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-r from-yellow-400 via-pink-500 to-red-500 opacity-20 blur-3xl animate-blob"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-yellow-400 opacity-20 blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute top-20 right-20 w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 via-pink-500 to-red-400 opacity-30 animate-bounce-slow"></div>
      <div className="absolute bottom-20 left-16 w-16 h-16 rounded-full bg-gradient-to-br from-yellow-300 via-orange-400 to-red-400 opacity-30 animate-bounce-slow animation-delay-1500"></div>

      <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
        {/* ===== Big CTA Heading ===== */}
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
          Ready to Upgrade Your <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-pink-300 to-white">
            Online Presence?
          </span>
        </h2>

        {/* Subheading */}
        <p className="text-white/90 text-lg md:text-xl mb-10">
          Take your business to the next level with a premium digital experience designed to convert visitors into loyal customers.
        </p>

        {/* CTA Button */}
        <button className="relative inline-block bg-gradient-to-r from-yellow-400 via-pink-500 to-red-400 text-white font-bold text-lg md:text-xl px-8 py-3 rounded-3xl shadow-2xl hover:scale-105 hover:shadow-3xl transition-transform">
          Request a Free Consultation
          {/* <span className="absolute -bottom-1 left-1/2 transform m -translate-x-1/2 w-16 h-1 bg-white rounded-full opacity-70 animate-pulse-slow"></span> */}
        </button>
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
          .animation-delay-2000 { animation-delay:2s; }

          @keyframes bounce-slow {
            0%,100% { transform: translateY(0); }
            50% { transform: translateY(-6px); }
          }
          .animate-bounce-slow { animation: bounce-slow 2s infinite; }

          @keyframes pulse-slow {
            0%,100% { transform: scaleX(1); opacity:0.7; }
            50% { transform: scaleX(1.2); opacity:1; }
          }
          .animate-pulse-slow { animation: pulse-slow 2.5s infinite; transform-origin:center; }
        `}
      </style>
    </section>
  );
}
