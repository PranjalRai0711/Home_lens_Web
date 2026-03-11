import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = () => {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER"
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const response = await fetch("http://localhost:8080/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const data = await response.text();

    if (data === "Registered") {

      // store user info
      localStorage.setItem("username", form.name);
      localStorage.setItem("role", form.role);

      // redirect based on role
      if (form.role === "BROKER") {
        navigate("/seller-home");
      } else {
        navigate("/buyer-home");
      }

    } else {
      alert(data);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200">

      <div className="bg-white shadow-xl rounded-lg p-10 w-[420px]">

        <h2 className="text-3xl font-semibold text-center mb-6">
          <span className="text-violet-700">Create</span> Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            required
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
          />

          <select
            name="role"
            onChange={handleChange}
            className="border border-gray-300 rounded-lg px-4 h-12 focus:border-violet-700 outline-none"
          >
            <option value="USER">Buyer</option>
            <option value="BROKER">Seller</option>
          </select>

          <button
            type="submit"
            className="bg-violet-700 hover:bg-violet-800 text-white py-3 rounded-lg transition"
          >
            Sign Up
          </button>

        </form>

      </div>

    </div>
  );
};

export default Signup;