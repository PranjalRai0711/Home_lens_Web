import React from "react";
import Image from "../assets/img/house-banner.png";

const IntroPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 overflow-hidden relative">

      {/* Glow Effects */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-400 rounded-full blur-[140px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-violet-500 rounded-full blur-[140px] opacity-40 animate-pulse"></div>

      {/* HERO SECTION */}
      <section className="max-w-[1200px] mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-10">

          {/* LEFT CONTENT */}
          <div className="flex-1 text-center lg:text-left animate-fadeUp">

            <h1 className="text-5xl lg:text-[65px] font-bold leading-tight mb-6">
              Find Your{" "}
              <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
                Perfect Home
              </span>{" "}
              With Homelens
            </h1>

            <p className="max-w-[520px] text-gray-700 mb-8 text-lg">
              Discover beautiful houses, apartments, and rental properties
              tailored to your lifestyle.
            </p>

            <a
              href="http://localhost:8080/oauth2/authorization/google"
              className="inline-block bg-gradient-to-r from-violet-600 to-pink-500 
                         text-white px-10 py-4 rounded-xl text-lg font-semibold 
                         hover:scale-105 transition shadow-lg"
            >
              Continue with Google 🚀
            </a>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex-1 flex justify-center animate-fadeIn">
            <img
              src={Image}
              alt="Home"
              className="max-w-[500px] hover:scale-105 transition duration-500 drop-shadow-2xl"
            />
          </div>

        </div>
      </section>

      {/* FEATURES */}
      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14 animate-slideUp">
            Why Choose{" "}
            <span className="text-violet-700">Homelens</span>?
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {[
              {
                title: "Smart Property Search",
                desc: "Search homes based on price, location and lifestyle."
              },
              {
                title: "Verified Listings",
                desc: "All properties are verified for safety & reliability."
              },
              {
                title: "Connect With Agents",
                desc: "Direct communication with owners and agents."
              }
            ].map((item, i) => (

              <div
                key={i}
                className="bg-white/70 backdrop-blur-xl p-8 rounded-2xl shadow-xl 
                           hover:scale-105 hover:shadow-2xl transition animate-fadeUp"
                style={{ animationDelay: `${i * 0.2}s` }}
              >
                <h3 className="text-xl font-semibold mb-3 text-violet-700">
                  {item.title}
                </h3>
                <p className="text-gray-600">
                  {item.desc}
                </p>
              </div>

            ))}

          </div>

        </div>
      </section>

      {/* PROPERTY TYPES */}
      <section className="py-20 relative z-10">
        <div className="max-w-[1100px] mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-14">
            Explore Property Types
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {["Apartments", "Family Houses", "Luxury Villas"].map((type, i) => (

              <div
                key={i}
                className="bg-white/70 backdrop-blur-xl p-10 text-center rounded-2xl 
                           shadow-lg hover:scale-105 hover:shadow-2xl transition"
              >
                <h3 className="text-xl font-semibold mb-2 text-violet-700">
                  {type}
                </h3>
                <p className="text-gray-600">
                  Premium living experience tailored for you.
                </p>
              </div>

            ))}

          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative z-10">
        <div className="max-w-[900px] mx-auto text-center px-6">

          <div className="bg-gradient-to-r from-violet-600 to-pink-500 text-white p-12 rounded-3xl shadow-2xl">

            <h2 className="text-4xl font-bold mb-4">
              Start Your Journey Today
            </h2>

            <p className="mb-8 text-white/90">
              Explore thousands of properties and connect with trusted agents.
            </p>

            <a
              href="http://localhost:8080/oauth2/authorization/google"
              className="bg-white text-violet-700 px-8 py-3 rounded-xl font-semibold 
                         hover:scale-105 transition"
            >
              Continue with Google
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-8 text-center text-gray-600 text-sm">
        © {new Date().getFullYear()} Homelens. All rights reserved.
      </footer>

    </div>
  );
};

export default IntroPage;