import React, { useState } from "react";
import { addProperty } from "../services/api";

const AddProperty = () => {

  const [form, setForm] = useState({
    description:"",
    address:"",
    price:"",
    area:"",
    pincode:"",
    city:"",
    type:"",
    contactnumber:"",
    images:[]
  });

  const [loading,setLoading] = useState(false);
  const [message,setMessage] = useState("");

  // ✅ Dropdown data
  const cities = [
    "Delhi", "Mumbai", "Bangalore", "Hyderabad",
    "Chennai", "Kolkata", "Pune", "Ahmedabad",
    "Jaipur", "Lucknow"
  ];

  const types = [
    "Flat", "Duplex", "Penthouse", "Bungalow", "Villa"
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]:e.target.value
    });
  };

  const handleImages = (e) => {

    const files = Array.from(e.target.files);

    setForm({
      ...form,
      images:[...form.images,...files]
    });

  };

  const removeImage = (index) => {

    const updated = form.images.filter((_,i)=>i!==index);

    setForm({
      ...form,
      images:updated
    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);
    setMessage("");

    const data = new FormData();

    Object.keys(form).forEach(key=>{

      if(key==="images"){

        form.images.forEach(file=>{
          data.append("images",file);
        });

      }else{

        data.append(key,form[key]);

      }

    });

    try{

      const res = await addProperty(data);
      setMessage(res);

      setForm({
        description:"",
        address:"",
        price:"",
        area:"",
        pincode:"",
        city:"",
        type:"",
        contactnumber:"",
        images:[]
      });

    }catch(err){

      setMessage("Failed to add property");

    }

    setLoading(false);
  };

  return(

  <div className="min-h-screen flex justify-center bg-gray-200 p-10 animate-fadeIn">

    <div className="bg-white shadow-xl rounded-lg p-10 w-[600px] animate-slideUp">

      <h1 className="text-3xl font-semibold mb-6 text-center">
        <span className="text-violet-700">Add</span> Property
      </h1>

      {message && (
        <p className="text-center text-green-600 mb-4">{message}</p>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 py-2 focus:border-violet-700 outline-none"
        />

        <input
        name="address"
        placeholder="Address"
        value={form.address}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        />

        <input
        type="number"
        name="price"
        placeholder="Price"
        value={form.price}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        />

        <input
        name="area"
        placeholder="Area"
        value={form.area}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        />

        <input
        type="number"
        name="pincode"
        placeholder="Pincode"
        value={form.pincode}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        />

        {/* ✅ City Dropdown */}
        <select
        name="city"
        value={form.city}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        >
          <option value="">Select City</option>
          {cities.map((c,i)=>(
            <option key={i} value={c}>{c}</option>
          ))}
        </select>

        {/* ✅ Type Dropdown */}
        <select
        name="type"
        value={form.type}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        >
          <option value="">Select Type</option>
          {types.map((t,i)=>(
            <option key={i} value={t}>{t}</option>
          ))}
        </select>

        <input
        type="number"
        name="contactnumber"
        placeholder="Contact Number"
        value={form.contactnumber}
        onChange={handleChange}
        required
        className="border rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
        />

        {/* Image Upload */}
        <div>

          <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImages}
          className="border rounded-lg p-2 w-full"
          />

          {/* Preview */}
          <div className="grid grid-cols-3 gap-3 mt-4">

            {form.images.map((img,index)=>(
              
              <div key={index} className="relative">

                <img
                src={URL.createObjectURL(img)}
                alt=""
                className="h-24 w-full object-cover rounded"
                />

                <button
                type="button"
                onClick={()=>removeImage(index)}
                className="absolute top-1 right-1 bg-black text-white text-xs px-2 rounded"
                >
                ✕
                </button>

              </div>

            ))}

          </div>

        </div>

        <button
        disabled={loading}
        className="bg-violet-700 hover:bg-violet-800 text-white py-3 rounded-lg transition flex justify-center items-center gap-2"
        >

          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              Uploading...
            </>
          ) : "Add Property"}

        </button>

      </form>

    </div>

  </div>

  );
};

export default AddProperty;