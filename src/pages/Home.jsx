import React from 'react';
import Banner from '../components/Banner';
import HouseList from '../components/HouseList';

const Home = () => {

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-[-120px] left-[-120px] w-[350px] h-[350px] bg-pink-400 rounded-full blur-[140px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-violet-500 rounded-full blur-[140px] opacity-40 animate-pulse"></div>

      {/* Banner */}
      <div className="relative z-10 animate-fadeIn">
        <Banner />
        <div className="relative z-10 flex justify-center mt-6 animate-fadeIn">

  <div className="bg-gradient-to-r from-violet-600 to-pink-500 text-white 
                  px-6 py-3 rounded-full shadow-lg 
                  text-sm md:text-base font-medium 
                  hover:scale-105 transition">

    🔐 Login to unlock features like wishlist, contact details & updates

  </div>

</div>
      </div>

      {/* Properties Section */}
      <div className="px-6 md:px-10 py-14 relative z-10">

        {/* Heading */}
        <div className="text-center mb-10 animate-slideUp">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">
            Explore{" "}
            <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
              Properties
            </span>
          </h2>
          <p className="text-gray-600 mt-2 text-base">
            Find homes that match your lifestyle ✨
          </p>
        </div>

        {/* 🔥 Sliding Rows */}
        <div className="space-y-8">

          {/* Row 1 */}
          <div className="overflow-hidden">
            <div className="flex gap-4 animate-scroll-left">
              <div className="scale-90">
                <HouseList />
              </div>
              <div className="scale-90">
                <HouseList />
              </div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="overflow-hidden">
            <div className="flex gap-4 animate-scroll-right">
              <div className="scale-90">
                <HouseList />
              </div>
              <div className="scale-90">
                <HouseList />
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default Home;