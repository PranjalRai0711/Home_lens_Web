import React, { useEffect, useState } from "react";
import { getWishlist } from "../services/api";

const API = "http://localhost:8080";

const Wishlist = () => {

  const [list, setList] = useState([]);

  useEffect(() => {
    loadWishlist();
  }, []);

  const loadWishlist = async () => {
    try {
      const data = await getWishlist();
      setList(data);
    } catch (err) {
      console.error(err);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 p-10 relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-violet-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>

      {/* Header */}
      <div className="text-center mb-12 animate-fadeUp relative z-10">
        <h1 className="text-5xl font-bold text-gray-800">
          ❤️ My{" "}
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Wishlist
          </span>
        </h1>
        <p className="text-gray-600 mt-2">
          Your saved dream properties ✨
        </p>
      </div>

      {/* CONTENT */}
      <div className="relative z-10">

        {list.length === 0 ? (

          <div className="text-center mt-20 animate-fadeIn">
            <p className="text-xl text-gray-500">
              😔 No items in your wishlist
            </p>
            <p className="text-gray-400 mt-2">
              Start adding properties you love ❤️
            </p>
          </div>

        ) : (

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {list.map((property, index) => (

              <div
                key={property.propertyid}
                className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden 
                           hover:scale-105 hover:shadow-2xl transition duration-300 animate-fadeUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >

                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={`${API}/propertyimage/${property.images?.[0]?.imageid}`}
                    className="h-52 w-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                {/* DETAILS */}
                <div className="p-5 space-y-2">

                  <h2 className="text-lg font-semibold text-gray-800 truncate">
                    {property.address}
                  </h2>

                  <p className="text-xl font-bold text-pink-600">
                    ₹ {property.price}
                  </p>

                  <div className="flex justify-between text-sm text-gray-600">
                    <span>{property.city}</span>
                    <span>{property.type}</span>
                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );
};

export default Wishlist;