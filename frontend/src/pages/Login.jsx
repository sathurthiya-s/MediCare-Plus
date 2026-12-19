import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/api";
import AuthLayout from "../components/AuthLayout";

export default function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  // ✅ ADD THIS (FIX FOR YOUR ERROR)
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", formData);

      localStorage.setItem("token", res.data.access_token);
      localStorage.setItem("role", res.data.role);

      if (res.data.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (res.data.role === "DOCTOR") {
        navigate("/doctor/dashboard");
      } else {
        navigate("/patient/dashboard");
      }

    } catch (err) {
      alert("Invalid Credentials");
    }
  };

  return (
    <AuthLayout
      title="Welcome Back"
      subtitle="Login to your MediCare account"
    >

      <form onSubmit={handleSubmit} className="space-y-6 mt-8">

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}   // ✅ FIXED
          className="w-full h-12 px-4 border rounded-xl"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}   // ✅ FIXED
          className="w-full h-12 px-4 border rounded-xl"
        />

        <button
          type="submit"
          className="w-full h-12 bg-blue-600 text-white rounded-xl"
        >
          Login
        </button>

      </form>

      <p className="text-center mt-6">
        Don't have an account?
        <Link to="/register" className="text-blue-600 ml-2">
          Sign Up
        </Link>
      </p>

    </AuthLayout>
  );
}