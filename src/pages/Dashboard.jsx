import React from "react";
import { Link } from "react-router-dom";

const Dashboard = () => {

  const username = localStorage.getItem("username");
  const role = localStorage.getItem("role");

  return (
    <section className="max-w-[1200px] mx-auto px-6 py-16 animate-fadeIn">

      {/* Welcome Section */}
      <h1 className="text-4xl font-semibold mb-6">
        Welcome, <span className="text-violet-700">{username}</span>
      </h1>

      <p className="text-gray-600 mb-10">
        Manage your properties, wishlist, and explore new homes.
      </p>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {/* Browse Properties */}
        <Link
          to="/home"
          className="border rounded-lg p-8 transition transform hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl duration-300 ease-in-out"
        >
          <h3 className="text-xl font-semibold mb-2">
            Browse Properties
          </h3>
          <p className="text-gray-600">
            Explore homes and apartments available for rent or purchase.
          </p>
        </Link>

        {/* Wishlist */}
        <Link
          to="/wishlist"
          className="border rounded-lg p-8 transition transform hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl duration-300 ease-in-out"
        >
          <h3 className="text-xl font-semibold mb-2">
            Your Wishlist
          </h3>
          <p className="text-gray-600">
            View the properties you saved for later.
          </p>
        </Link>

        {/* Seller Options */}
        {role === "BROKER" && (
          <Link
            to="/add-property"
            className="border rounded-lg p-8 transition transform hover:-translate-y-2 hover:scale-[1.02] hover:shadow-xl duration-300 ease-in-out"
          >
            <h3 className="text-xl font-semibold mb-2">
              Add Property
            </h3>
            <p className="text-gray-600">
              List your property and reach thousands of buyers.
            </p>
          </Link>
        )}

      </div>

    </section>
  );
};

export default Dashboard;