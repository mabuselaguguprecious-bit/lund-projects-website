"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#08111f]/95 backdrop-blur-xl shadow-2xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
        {/* Logo */}

        <a href="#" className="flex flex-col">
          <span className="text-3xl font-black tracking-[5px] text-white">
            LUND
          </span>

          <span className="text-sm tracking-[7px] text-yellow-400">
            PROJECTS
          </span>
        </a>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex gap-10 text-white font-medium">
          <a
            href="#home"
            className="hover:text-yellow-400 transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-yellow-400 transition duration-300"
          >
            About
          </a>

          <a
            href="#projects"
            className="hover:text-yellow-400 transition duration-300"
          >
            Projects
          </a>

          <a
            href="#services"
            className="hover:text-yellow-400 transition duration-300"
          >
            Services
          </a>

          <a
            href="#contact"
            className="hover:text-yellow-400 transition duration-300"
          >
            Contact
          </a>
        </nav>

        {/* Button */}

        <button className="hidden lg:block bg-yellow-500 hover:bg-yellow-400 text-black font-semibold px-7 py-3 rounded-full transition duration-300 hover:scale-105">
          Request Quote
        </button>
      </div>
    </header>
  );
}