import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../api/api";
import AuthLayout from "../components/AuthLayout";

export default function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    password: "",
    role: "PATIENT",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await API.post(
        "/auth/register",
        formData
      );

      alert("Registration Successful");

      navigate("/");

    } catch (err) {

      alert(
        err.response?.data?.detail ||
        "Registration Failed"
      );

    }
  };

  return (
    <AuthLayout
      title="Create Account"
      subtitle="Register your MediCare account"
    >

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="full_name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl"
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          onChange={handleChange}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl"
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl"
        />

        <select
          name="role"
          onChange={handleChange}
          className="w-full h-12 px-4 border border-gray-300 rounded-xl"
        >
          <option value="PATIENT">PATIENT</option>
          <option value="DOCTOR">DOCTOR</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button
          type="submit"
          className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold"
        >
          Create Account
        </button>

      </form>

      <p className="text-center mt-6 text-gray-500">

        Already have an account?

        <Link
          to="/"
          className="text-blue-600 ml-2 font-semibold"
        >
          Login
        </Link>

      </p>

    </AuthLayout>
  );
}