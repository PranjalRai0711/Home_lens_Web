"use client"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const API_BASE_URL = "http://localhost:8080"

export default function Signup() {

  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [role, setRole] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSubmit = async (e) => {

    e.preventDefault()
    setIsLoading(true)
    setError(null)

    try {

      const formData = new FormData()
      formData.append("name", name)
      formData.append("role", role)

      const response = await fetch(`${API_BASE_URL}/register`, {
        method: "POST",
        body: formData,
        credentials: "include"
      })

      const result = await response.text()

      if (response.ok) {

        if (result === "Registered") {
          navigate("/signup-success")
        } else {
          setError(result)
        }

      } else {
        setError("Registration failed")
      }

    } catch {
      setError("Server connection error")
    }

    setIsLoading(false)
  }

  return (

    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-violet-100 via-white to-pink-100">

      <div className="bg-white/70 backdrop-blur-xl shadow-2xl rounded-2xl p-10 w-[420px] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] transition">

        <h2 className="text-4xl font-bold text-center mb-6">
          <span className="text-violet-700">Create</span> Account
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Full Name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border rounded-xl px-4 h-12 focus:ring-2 focus:ring-violet-400 outline-none"
          />

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            required
            className="border rounded-xl px-4 h-12 focus:ring-2 focus:ring-violet-400 outline-none"
          >
            <option value="">Select Role</option>
            <option value="USER">Client</option>
            <option value="BROKER">Broker</option>
          </select>

          {error && (
            <p className="text-red-500 text-center text-sm">{error}</p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="bg-gradient-to-r from-violet-600 to-pink-500 text-white py-3 rounded-xl font-semibold hover:scale-105 transition"
          >
            {isLoading ? "Signing up..." : "Sign Up"}
          </button>

        </form>

      </div>

    </div>
  )
}