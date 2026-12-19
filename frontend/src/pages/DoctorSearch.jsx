import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaSearch,
  FaUserMd,
  FaStar,
  FaMoneyBillWave,
  FaStethoscope
} from "react-icons/fa";

export default function DoctorSearch() {

  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    search: "",
    specialization: "",
    department_id: "",
    available: "",
    min_fee: "",
    max_fee: ""
  });

  const fetchDoctors = async () => {
    try {
      setLoading(true);

      // ✅ CLEAN PARAMS (IMPORTANT FIX)
      const params = {
        search: filters.search || undefined,
        specialization: filters.specialization || undefined,
        department_id: filters.department_id ? Number(filters.department_id) : undefined,
        available:
          filters.available === ""
            ? undefined
            : filters.available === "true"
            ? true
            : filters.available === "false"
            ? false
            : undefined,

        min_fee: filters.min_fee ? Number(filters.min_fee) : undefined,
        max_fee: filters.max_fee ? Number(filters.max_fee) : undefined
      };

      const res = await API.get("/doctors/", { params });

      setDoctors(res.data || []);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  const handleChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const handleClear = () => {
    setFilters({
      search: "",
      specialization: "",
      department_id: "",
      available: "",
      min_fee: "",
      max_fee: ""
    });

    setTimeout(fetchDoctors, 100);
  };

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white p-8 rounded-3xl shadow-xl">
        <div className="flex items-center gap-3">
          <FaStethoscope className="text-3xl" />
          <h1 className="text-3xl font-bold">Find Doctors</h1>
        </div>
        <p className="text-cyan-100 mt-2">
          Search by specialization, department, fees & availability
        </p>
      </div>

      {/* FILTERS */}
      <div className="bg-white p-6 rounded-3xl shadow-lg grid md:grid-cols-6 gap-4">

        <input
          name="search"
          placeholder="Search"
          value={filters.search}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-cyan-500"
        />

        <input
          name="specialization"
          placeholder="Specialization"
          value={filters.specialization}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-cyan-500"
        />

        <input
          name="department_id"
          placeholder="Department ID"
          value={filters.department_id}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-cyan-500"
        />

        <input
          name="min_fee"
          type="number"
          placeholder="Min Fee"
          value={filters.min_fee}
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <input
          name="max_fee"
          type="number"
          placeholder="Max Fee"
          value={filters.max_fee}
          onChange={handleChange}
          className="border p-3 rounded-xl"
        />

        <select
          name="available"
          value={filters.available}
          onChange={handleChange}
          className="border p-3 rounded-xl"
        >
          <option value="">All</option>
          <option value="true">Available</option>
          <option value="false">Unavailable</option>
        </select>

      </div>

      {/* BUTTONS */}
      <div className="flex gap-3">
        <button
          onClick={fetchDoctors}
          className="bg-cyan-600 text-white px-6 py-2 rounded-xl flex items-center gap-2"
        >
          <FaSearch /> Search
        </button>

        <button
          onClick={handleClear}
          className="bg-gray-200 px-6 py-2 rounded-xl"
        >
          Clear
        </button>
      </div>

      {/* RESULTS */}
      {loading ? (
        <p className="text-center text-gray-500">Loading doctors...</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">

          {doctors.length === 0 ? (
            <p className="text-center text-gray-500 col-span-full">
              No doctors found
            </p>
          ) : (
            doctors.map((doc) => (
              <div key={doc.id} className="bg-white p-6 rounded-3xl shadow-lg hover:shadow-xl transition">

                {/* HEADER */}
                <div className="flex items-center gap-3">
                  <FaUserMd className="text-cyan-600 text-2xl" />
                  <div>
                    <h2 className="font-bold text-lg">
                      {doc.specialization}
                    </h2>
                    <p className="text-gray-500">
                      Department ID: {doc.department_id}
                    </p>
                  </div>
                </div>

                {/* DETAILS */}
                <div className="mt-4 space-y-2 text-sm">

                  <p className="flex items-center gap-2">
                    <FaMoneyBillWave className="text-green-600" />
                    ₹{doc.consultation_fee}
                  </p>

                  <p>
                    Experience: {doc.experience} yrs
                  </p>

                  <p className="flex items-center gap-2">
                    <FaStar className="text-yellow-500" />
                    4.5
                  </p>

                </div>

                {/* STATUS */}
                <div className="mt-4">
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    doc.availability_status === "available"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                  }`}>
                    {doc.availability_status}
                  </span>
                </div>

              </div>
            ))
          )}

        </div>
      )}

    </div>
  );
}