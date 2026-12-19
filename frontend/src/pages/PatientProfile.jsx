import { useEffect, useState } from "react";
import API from "../api/api";

export default function PatientProfile() {

  const [formData, setFormData] = useState({
    full_name: "",
    gender: "",
    age: "",
    blood_group: "",
    phone: "",
    address: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/patients/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.data) setFormData(res.data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await API.put("/patients/me", formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      alert("Profile Updated Successfully");

    } catch {
      try {
        await API.post("/patients", formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        alert("Profile Created Successfully");

      } catch {
        alert("Something went wrong");
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="text-gray-500 text-lg">Loading Profile...</div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto">

      {/* HEADER CARD */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-8 rounded-3xl shadow-xl mb-8">

        <h1 className="text-3xl font-bold">
          Patient Profile
        </h1>

        <p className="text-sm opacity-90 mt-2">
          Manage your personal & medical information
        </p>

      </div>

      {/* MAIN CARD */}
      <div className="bg-white rounded-3xl shadow-lg p-10">

        {/* PROFILE AVATAR SECTION */}
        <div className="flex items-center gap-6 mb-10">

          <div className="w-24 h-24 rounded-full bg-cyan-600 flex items-center justify-center text-white text-3xl font-bold shadow-md">
            {formData.full_name ? formData.full_name.charAt(0) : "P"}
          </div>

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {formData.full_name || "Patient Name"}
            </h2>

            <p className="text-gray-500">
              Patient ID: MED-{Math.floor(Math.random() * 10000)}
            </p>
          </div>

        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

          <div>
            <label className="text-sm text-gray-500">Full Name</label>
            <input
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border focus:ring-2 focus:ring-cyan-400 outline-none"
              placeholder="Enter full name"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border"
            >
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-gray-500">Age</label>
            <input
              name="age"
              value={formData.age}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border"
              placeholder="Enter age"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Blood Group</label>
            <input
              name="blood_group"
              value={formData.blood_group}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border"
              placeholder="e.g. O+"
            />
          </div>

          <div>
            <label className="text-sm text-gray-500">Phone</label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border"
              placeholder="Phone number"
            />
          </div>

          <div className="col-span-2">
            <label className="text-sm text-gray-500">Address</label>
            <input
              name="address"
              value={formData.address}
              onChange={handleChange}
              className="w-full mt-1 p-4 rounded-xl border"
              placeholder="Full address"
            />
          </div>

          {/* SAVE BUTTON */}
          <button
            type="submit"
            disabled={saving}
            className="col-span-2 bg-cyan-600 text-white py-4 rounded-xl font-semibold hover:bg-cyan-700 transition shadow-md"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>

        </form>

      </div>
    </div>
  );
}