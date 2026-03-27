import React, { useEffect, useState } from "react";
import { getMyProperties } from "../services/api";
import { useLocation, useNavigate } from "react-router-dom";

const API = "http://localhost:8080";

const MyProperties = () => {

  const [properties, setProperties] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const message = params.get("msg");

  useEffect(() => {
    loadProperties();
  }, []);

  useEffect(() => {
    if (message) {
      setTimeout(() => {
        window.history.replaceState({}, document.title, "/my-properties");
      }, 2000);
    }
  }, []);

  const loadProperties = async () => {
    try {
      const data = await getMyProperties();

      if (Array.isArray(data)) setProperties(data);
      else if (Array.isArray(data.body)) setProperties(data.body);
      else setProperties([]);

    } catch {
      setProperties([]);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 p-10 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-violet-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>

      {/* Heading */}
      <h1 className="text-5xl font-bold text-center mb-10 animate-slideUp">
        My <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
          Properties
        </span>
      </h1>

      {/* Success Message */}
      {message === "updated" && (
        <p className="text-green-600 text-center mb-6 font-medium animate-fadeIn">
          Property Updated Successfully ✔
        </p>
      )}

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        {properties.map((property, index) => (

          <div
            key={property.propertyid}
            className="bg-white/60 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden 
                       hover:scale-105 hover:shadow-[0_20px_60px_rgba(0,0,0,0.2)] 
                       transition duration-300 animate-fadeUp"
            style={{ animationDelay: `${index * 0.1}s` }}
          >

            {/* Image */}
            <div className="overflow-hidden">
              {property.images?.[0] ? (
                <img
                  src={`${API}/propertyimage/${property.images[0].imageid}`}
                  className="h-52 w-full object-cover transition duration-500 hover:scale-110"
                />
              ) : (
                <div className="h-52 flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            {/* Details */}
            <div className="p-5 space-y-2">

              <h2 className="text-lg font-semibold text-gray-800">
                {property.address}
              </h2>

              <p className="text-xl font-bold text-pink-600">
                ₹ {property.price}
              </p>

              <div className="text-sm text-gray-600 flex justify-between">
                <span>{property.city}</span>
                <span>{property.type}</span>
              </div>

              <p className="text-gray-500 text-sm line-clamp-2">
                {property.description}
              </p>

              {/* Button */}
              <button
                onClick={() => navigate(`/update-property/${property.propertyid}`)}
                className="mt-3 w-full bg-gradient-to-r from-violet-600 to-pink-500 
                           text-white py-2 rounded-xl font-medium 
                           hover:scale-105 hover:shadow-lg transition"
              >
                Update Property
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
};

export default MyProperties;