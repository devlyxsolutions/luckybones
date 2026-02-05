import { useState } from "react";
import logo from "../assets/logo.png"; // <-- import your logo here

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Why Us", href: "#why-us" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full z-50">
  {/* ===== Desktop Navbar ===== */}
  <div className="backdrop-blur-xl bg-white/80 border-b border-gray-200">
    <div className="max-w-7xl mx-auto px-4 -py-7 flex items-center justify-between">
      {/* Logo */}
{/* Logo */}
<div className="cursor-pointer relative">
  <img
    src={logo}
    alt="Lucky Bones Logo"
    className="h-24 md:h-24 w-auto object-contain"
  />
</div>

      {/* Desktop Menu */}
      <nav className="hidden md:flex items-center gap-10">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.href}
            className="relative font-medium text-gray-700 transition group"
          >
            {item.label}
            {/* Hover underline RED */}
            <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
          </a>
        ))}

        {/* Desktop CTA */}
        <button className="relative ml-4 overflow-hidden rounded-full px-7 py-2.5 font-semibold text-white transition-all group">
          <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-500 group-hover:scale-105 transition-transform duration-300"></span>
          <span className="absolute inset-0 opacity-0 group-hover:opacity-30 bg-red-500 blur-xl transition"></span>
          <span className="relative">Get Free Quote</span>
        </button>
      </nav>

      {/* Mobile Toggle */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden text-gray-900"
        aria-label="Toggle Menu"
      >
        {!open ? (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        ) : (
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12" />
          </svg>
        )}
      </button>
    </div>
  </div>

      {/* ===== Mobile Menu Card ===== */}
      <div
        className={`md:hidden transition-all duration-300 ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-6 pointer-events-none"
        }`}
      >
        <div className="mx-4 mt-4 rounded-2xl bg-white/95 backdrop-blur shadow-2xl p-6 space-y-6 flex flex-col items-center">
          {/* Mobile Links stacked in column & centered */}
          {menuItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="relative text-lg font-semibold text-gray-800 transition group py-2 text-center"
            >
              {item.label}
              {/* RED underline */}
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 h-[2px] w-0 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}

          {/* Mobile Premium CTA */}
          <button className="group relative w-full overflow-hidden rounded-xl py-3 font-semibold text-white transition-all mt-2">
            <span className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-500 transition-transform duration-300 group-hover:scale-105"></span>
            <span className="absolute inset-0 opacity-0 group-hover:opacity-40 bg-red-500 blur-xl transition"></span>

            <span className="relative flex items-center justify-center gap-2">
              Get Free Quote
              <svg
                className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
