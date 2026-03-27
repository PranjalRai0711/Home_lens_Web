import React, { useState } from "react";
import { searchProperty, addToWishlist } from "../services/api";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:8080";

const BuyerHome = () => {

  const [form, setForm] = useState({
    city: "",
    price: "",
    type: ""
  });

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const cities = ["Delhi","Mumbai","Bangalore","Hyderabad","Chennai","Kolkata","Pune","Ahmedabad","Jaipur","Lucknow"];
  const types = ["Flat","Duplex","Penthouse","Bungalow","Villa"];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const data = await searchProperty(form.city, form.price, form.type);
      setProperties(data);
    } catch (err) {
      console.error(err);
      setProperties([]);
    }

    setLoading(false);
  };

  const handleWishlist = async (id) => {
    try {
      const msg = await addToWishlist(id);
      alert(msg);
    } catch (err) {
      console.error(err);
    }
  };

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 p-8">

      {/* Glow Background */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-violet-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>

      {/* HEADER */}
      <div className="text-center mb-12 animate-fadeUp relative z-10">
        <h1 className="text-5xl font-bold text-gray-800">
          Find Your{" "}
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Dream Property
          </span>
        </h1>
        <p className="text-gray-600 mt-3 text-lg">
          Search from thousands of premium listings ✨
        </p>
      </div>

      {/* SEARCH BOX */}
      <div className="bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl p-6 mb-14 max-w-5xl mx-auto border border-white/40 animate-fadeIn">

        <form onSubmit={handleSearch} className="grid md:grid-cols-4 gap-4">

          <select
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          >
            <option value="">City</option>
            {cities.map((c,i)=><option key={i}>{c}</option>)}
          </select>

          <input
            name="price"
            type="number"
            placeholder="Max Price"
            value={form.price}
            onChange={handleChange}
            required
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <select
            name="type"
            value={form.type}
            onChange={handleChange}
            required
            className="p-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          >
            <option value="">Type</option>
            {types.map((t,i)=><option key={i}>{t}</option>)}
          </select>

          <button
            type="submit"
            className="bg-gradient-to-r from-violet-600 to-pink-500 text-white rounded-xl font-semibold hover:scale-105 transition shadow-lg"
          >
            Search
          </button>

        </form>

      </div>

      {/* RESULTS */}
      {loading ? (
        <p className="text-center text-lg animate-pulse">Searching...</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">

          {properties.length === 0 ? (
            <p className="text-center col-span-full text-gray-500">
              No properties found
            </p>
          ) : (
            properties.map(property => (

              <div
                key={property.propertyid}
                className="bg-white/70 backdrop-blur-xl rounded-3xl shadow-xl overflow-hidden 
                           hover:scale-105 hover:shadow-2xl transition duration-300"
              >

                {/* IMAGE */}
                <div className="overflow-hidden">
                  <img
                    src={`${API}/propertyimage/${property.images?.[0]?.imageid}`}
                    className="h-48 w-full object-cover hover:scale-110 transition duration-500"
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

                  {/* BUTTON */}
                  <button
                    onClick={() => handleWishlist(property.propertyid)}
                    className="mt-3 w-full bg-gradient-to-r from-pink-500 to-violet-600 
                               text-white py-2 rounded-xl font-medium 
                               hover:scale-105 hover:shadow-lg transition"
                  >
                    ❤️ Add to Wishlist
                  </button>

                </div>

              </div>

            ))
          )}

        </div>
      )}

    </div>
  );
};

export default BuyerHome;