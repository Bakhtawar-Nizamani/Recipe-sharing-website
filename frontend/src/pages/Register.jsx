import { useState } from "react"
import React from 'react'
import { Link, useNavigate } from "react-router-dom"
import api from "../api"
const Register = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await api.post("/user/register", form)
      localStorage.setItem("token", data.token)
      localStorage.setItem("user", JSON.stringify(data.user))
      alert("Registered Successfully")
      navigate("/")
    } catch (error) {

      alert(error.response?.data?.message || "Something went wrong")
    }
  }

  return (
    <>

      <div className="min-h-80vh flex items-center justify-center px-4 py-10">

        <form onSubmit={handleSubmit} className="flex flex-col w-full max-w-md gap-5">


          <div className="name">
            <label className="label mb-2">Name</label>

            <input
              type="text"
              name="name"
              className="input w-full"
              placeholder="Enter your name"
              required
              value={form.name}
              onChange={handleChange}
            />
          </div>


          <div className="email">
            <label className="label mb-2">Email</label>

            <input
              type="email"
              name="email"
              className="input w-full"
              placeholder="Enter your email"
              required
              value={form.email}
              onChange={handleChange}
            />
          </div>


          <div className="password">
            <label className="label mb-2">Password</label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input w-full pr-16"
                placeholder="Enter your password"
                required
                value={form.password}
                onChange={handleChange}
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-orange-500"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>


          <button
            type="submit"
            className="bg-orange-400 hover:bg-orange-500 transition text-white mt-3 px-5 py-3 rounded-2xl w-full"
          >
            Register
          </button>

          <p className="text-gray-600 text-sm text-center">
            Already have an account? {" "}
            <Link to="/Login" className="text-orange-400 hover:underline">
              Login
            </Link>
          </p>

        </form>
      </div>
    </>
  )
}

export default Register
