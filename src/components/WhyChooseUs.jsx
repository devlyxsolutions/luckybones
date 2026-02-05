import React from "react";
import { motion } from "framer-motion";
import { FaCheck, FaLightbulb, FaCogs, FaShieldAlt, FaRocket } from "react-icons/fa";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <FaLightbulb />,
      title: "Conversion-focused design",
      desc: "We craft websites that prioritize conversion and engagement, ensuring your visitors become loyal customers.",
    },
    {
      icon: <FaCogs />,
      title: "Clean, scalable code",
      desc: "Our development practices ensure clean, maintainable, and scalable code for long-term success.",
    },
    {
      icon: <FaShieldAlt />,
      title: "Modern UI/UX principles",
      desc: "We design interfaces that delight users while maximizing usability and engagement.",
    },
    {
      icon: <FaRocket />,
      title: "SEO & speed optimized",
      desc: "Websites built for performance and search visibility, giving you a competitive edge.",
    },
    {
      icon: <FaCheck />,
      title: "Ongoing support",
      desc: "We provide continuous support to ensure your online presence grows with your business.",
    },
  ];

  return (
    <section className="relative bg-gradient-to-br from-red-50 via-red-100 to-pink-50 px-6 sm:px-16 pt-32 pb-32 overflow-hidden">
      {/* Background floating blobs */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-red-400 opacity-20 blur-3xl animate-blob"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-gradient-to-r from-pink-500 via-red-400 to-red-500 opacity-20 blur-3xl animate-blob animation-delay-2000"></div>

      <div className="relative z-10 max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">
        {/* LEFT – Sticky Info */}
        <div className="lg:sticky top-36 self-start space-y-10">
          <h2 className="text-4xl sm:text-5xl font-semibold leading-tight text-gray-900">
            Why Businesses <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 via-pink-500 to-red-500">Choose Lucky Bones</span>
          </h2>
          <p className="text-gray-800 text-lg leading-relaxed">
            We empower businesses with <span className="font-semibold text-red-600">premium digital solutions</span> that combine design, strategy, and technology to create measurable growth and a luxurious online experience.
          </p>
          <div className="border-l-2 border-red-500 pl-6 space-y-4">
            <p className="text-gray-900 font-medium">✔ Conversion-focused design</p>
            <p className="text-gray-900 font-medium">✔ Clean, scalable code</p>
            <p className="text-gray-900 font-medium">✔ Modern UI/UX principles</p>
            <p className="text-gray-900 font-medium">✔ SEO & speed optimized</p>
            <p className="text-gray-900 font-medium">✔ Ongoing support</p>
          </div>
          <button className="mt-6 px-8 py-4 rounded-full border border-red-300 text-red-900 bg-red-50 hover:bg-red-100 transition-all duration-300 font-semibold">
            Schedule a Consultation
          </button>
        </div>

        {/* RIGHT – Vertical Timeline */}
        <div className="space-y-20">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12 }}
              whileHover={{ x: 12 }}
              className="relative pl-12 border-l border-red-200"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-2.5 top-2 w-5 h-5 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-red-500 shadow-lg" />

              {/* Icon */}
              <div className="text-red-500 text-2xl mb-3">{item.icon}</div>

              <h3 className="text-gray-900 text-xl font-semibold">{item.title}</h3>
              <p className="text-gray-700 mt-3 leading-relaxed max-w-xl">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-4xl mx-auto text-center mt-32"
      >
        <p className="text-gray-500 text-sm tracking-wide mb-4">
          Trusted by businesses looking for premium digital growth
        </p>
        <h3 className="text-gray-900 text-2xl sm:text-3xl font-semibold">
          Ready to scale your business online?
        </h3>
        <div className="flex justify-center gap-6 mt-8">
          <button className="px-8 py-4 rounded-full bg-gradient-to-r from-red-500 via-pink-500 to-red-400 text-white font-semibold hover:scale-105 transition">
            Contact Us
          </button>
          <a
            href="mailto:contact@luckybones.co"
            className="px-8 py-4 rounded-full border border-red-300 text-red-900 hover:bg-red-100 transition"
          >
            Email Us
          </a>
        </div>
      </motion.div>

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
        `}
      </style>
    </section>
  );
}
