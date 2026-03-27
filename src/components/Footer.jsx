import React from "react";
import { FaLocationArrow, FaMobileAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full relative bg-gradient-to-br from-violet-100 via-white to-pink-100 overflow-hidden">

      {/* Glow Effects */}
      <div className="absolute top-[-80px] left-[-80px] w-[250px] h-[250px] bg-pink-300 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-80px] right-[-80px] w-[250px] h-[250px] bg-violet-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>

      {/* MAIN CONTENT */}
      <div className="relative max-w-[1200px] mx-auto px-6 py-16 grid md:grid-cols-4 gap-10 text-gray-700">

        {/* About */}
        <div className="animate-fadeUp">
          <h2 className="text-2xl font-bold mb-4 text-violet-700">
            About
          </h2>
          <p className="text-sm leading-relaxed text-gray-600">
            We connect tenants with verified property owners to ensure comfort,
            safety, and transparency. Discover homes tailored to your lifestyle.
          </p>
        </div>

        {/* Contact */}
        <div className="animate-fadeUp delay-100">
          <h2 className="text-2xl font-bold mb-4 text-violet-700">
            Contact
          </h2>

          <div className="flex items-start gap-3 mb-4 hover:translate-x-1 transition">
            <FaLocationArrow className="mt-1 text-violet-600" />
            <span className="text-sm text-gray-600">
              Jhunsi, Prayagraj,<br />Uttar Pradesh-211019
            </span>
          </div>

          <div className="flex items-center gap-3 mb-4 hover:translate-x-1 transition">
            <FaMobileAlt className="text-violet-600" />
            <span className="text-sm text-gray-600">+91XXXXXXXXXX</span>
          </div>

          <div className="flex items-center gap-3 hover:translate-x-1 transition">
            <FaEnvelope className="text-violet-600" />
            <span className="text-sm text-gray-600">abc@gmail.com</span>
          </div>
        </div>

        {/* Locations */}
        <div className="animate-fadeUp delay-200">
          <h2 className="text-2xl font-bold mb-4 text-violet-700">
            Locations
          </h2>

          <div className="space-y-2 text-sm">
            {["Mumbai", "Delhi", "Prayagraj", "Lucknow", "Pune"].map((city, i) => (
              <div
                key={i}
                className="cursor-pointer hover:text-violet-600 hover:translate-x-1 transition"
              >
                {city}
              </div>
            ))}
          </div>
        </div>

        {/* Pages */}
        <div className="animate-fadeUp delay-300">
          <h2 className="text-2xl font-bold mb-4 text-violet-700">
            Pages
          </h2>

          <div className="space-y-2 text-sm">
            {[
              { name: "Home", link: "/" },
              { name: "About", link: "/about" },
              { name: "Privacy Policy", link: "/privacy" },
              { name: "Terms & Conditions", link: "/terms" },
              { name: "Contact Us", link: "/contact" }
            ].map((item, i) => (
              <a
                key={i}
                href={item.link}
                className="block hover:text-violet-600 hover:translate-x-1 transition"
              >
                {item.name}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* BOTTOM BAR */}
      <div className="bg-gradient-to-r from-violet-600 to-pink-500 text-white text-center py-4 text-sm font-medium tracking-wide">
        © {new Date().getFullYear()} Homelens — All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;