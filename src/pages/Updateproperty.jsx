import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProperty } from "../services/api";

const UpdateProperty = () => {

  const { id } = useParams();

  const [form, setForm] = useState({
    description: "",
    address: "",
    price: "",
    area: "",
    pincode: "",
    city: "",
    type: "",
    contactnumber: ""
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProperty();
  }, [id]);

  const loadProperty = async () => {
    try {
      const data = await getProperty(id);

      setForm({
        description: data.description || "",
        address: data.address || "",
        price: data.price || "",
        area: data.area || "",
        pincode: data.pincode || "",
        city: data.city || "",
        type: data.type || "",
        contactnumber: data.contactnumber || ""
      });

    } catch (err) {
      console.error("Error loading property", err);
    }

    setLoading(false);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // 🔥 LOADING UI
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-xl">
        Loading property details...
      </div>
    );
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-violet-200 via-pink-100 to-yellow-100 flex items-center justify-center relative overflow-hidden">

      {/* Glow Background */}
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-pink-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[300px] h-[300px] bg-violet-400 rounded-full blur-[120px] opacity-40 animate-pulse"></div>

      {/* Form Card */}
      <div className="relative z-10 bg-white/60 backdrop-blur-xl shadow-2xl rounded-3xl p-8 w-full max-w-2xl animate-fadeUp border border-white/40">

        <h2 className="text-3xl font-bold text-center mb-6">
          <span className="bg-gradient-to-r from-violet-600 to-pink-500 bg-clip-text text-transparent">
            Update
          </span>{" "}
          Property
        </h2>

        <form
          action={`http://localhost:8080/updateproperty/${id}`}
          method="post"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >

          <input
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Description"
            className="col-span-2 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="col-span-2 px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Price"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="area"
            value={form.area}
            onChange={handleChange}
            placeholder="Area"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="pincode"
            value={form.pincode}
            onChange={handleChange}
            placeholder="Pincode"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            placeholder="City"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="type"
            value={form.type}
            onChange={handleChange}
            placeholder="Type"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <input
            name="contactnumber"
            value={form.contactnumber}
            onChange={handleChange}
            placeholder="Contact Number"
            className="px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <button
            type="submit"
            className="col-span-2 mt-4 bg-gradient-to-r from-violet-600 to-pink-500 
                       text-white py-3 rounded-xl font-semibold 
                       hover:scale-105 transition shadow-lg"
          >
            Update Property
          </button>

        </form>

      </div>

    </div>
  );
};

export default UpdateProperty;