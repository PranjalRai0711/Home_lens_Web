import React from "react";
import { Link } from "react-router-dom";

const SellerHome = () => {

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-white to-pink-100 p-10">

      <h1 className="text-5xl font-bold mb-12 text-center">
        <span className="text-violet-700">Seller</span> Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">

        {/* Add Property */}
        <Link
          to="/add-property"
          className="group bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
        >
          <h2 className="text-2xl font-semibold text-violet-700 mb-2">
            ➕ Add Property
          </h2>
          <p className="text-gray-600 group-hover:text-gray-800">
            List a new property with images and details
          </p>
        </Link>

        {/* My Properties */}
        <Link
          to="/my-properties"
          className="group bg-white/70 backdrop-blur-xl p-10 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition duration-300"
        >
          <h2 className="text-2xl font-semibold text-violet-700 mb-2">
            🏠 My Properties
          </h2>
          <p className="text-gray-600 group-hover:text-gray-800">
            Manage and update your listed properties
          </p>
        </Link>

      </div>

    </div>

  );
};

export default SellerHome;