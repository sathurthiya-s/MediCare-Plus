import { useEffect, useState } from "react";
import API from "../api/api";

export default function BedManagement() {

  const [wards, setWards] = useState([]);
  const [beds, setBeds] = useState([]);
  const [patients, setPatients] = useState([]);

  const [selectedWard, setSelectedWard] = useState("");
  const [form, setForm] = useState({
    bed_id: "",
    patient_id: ""
  });

  // ================= LOAD WARDS =================
  useEffect(() => {
    fetchWards();
    fetchPatients();
  }, []);

  const fetchWards = async () => {
    const res = await API.get("/beds/wards");
    setWards(res.data);
  };

  const fetchPatients = async () => {
    const res = await API.get("/patients/");
    setPatients(res.data);
  };

  const fetchBeds = async (wardId) => {
    setSelectedWard(wardId);
    const res = await API.get(`/beds/ward/${wardId}`);
    setBeds(res.data);
  };

  const allocateBed = async () => {
    await API.post("/beds/allocate", form);
    alert("Bed allocated successfully");
    fetchBeds(selectedWard);
  };

  const releaseBed = async (id) => {
    await API.put(`/beds/release/${id}`);
    fetchBeds(selectedWard);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-br from-slate-50 to-blue-50">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-6 rounded-3xl mb-6 shadow-xl">
        <h1 className="text-2xl font-bold">Hospital Bed Management</h1>
        <p>Allocate & manage hospital beds efficiently</p>
      </div>

      {/* WARD SELECT */}
      <div className="bg-white p-6 rounded-3xl shadow-lg mb-6">
        <h2 className="font-semibold mb-4">Select Ward</h2>

        <div className="flex gap-4 flex-wrap">
          {wards.map((w) => (
            <button
              key={w.id}
              onClick={() => fetchBeds(w.id)}
              className="px-4 py-2 rounded-xl bg-blue-100 hover:bg-blue-200"
            >
              {w.name} (Floor {w.floor})
            </button>
          ))}
        </div>
      </div>

      {/* BED GRID */}
      <div className="bg-white p-6 rounded-3xl shadow-lg mb-6">

        <h2 className="font-semibold mb-4">Beds</h2>

        <div className="grid md:grid-cols-4 gap-4">
          {beds.map((b) => (
            <div
              key={b.id}
              className={`p-4 rounded-2xl border shadow-sm ${
                b.is_occupied ? "bg-red-100" : "bg-green-100"
              }`}
            >
              <p className="font-bold">Bed {b.bed_number}</p>
              <p>{b.is_occupied ? "Occupied" : "Available"}</p>

              {b.is_occupied && (
                <button
                  onClick={() => releaseBed(b.id)}
                  className="mt-2 bg-red-500 text-white px-3 py-1 rounded-xl"
                >
                  Release
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* ALLOCATION PANEL */}
      <div className="bg-white p-6 rounded-3xl shadow-lg">

        <h2 className="font-semibold mb-4">Allocate Bed</h2>

        <div className="grid md:grid-cols-2 gap-4">

          <select
            name="bed_id"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          >
            <option>Select Bed</option>
            {beds
              .filter(b => !b.is_occupied)
              .map(b => (
                <option key={b.id} value={b.id}>
                  Bed {b.bed_number}
                </option>
              ))}
          </select>

          <select
            name="patient_id"
            onChange={handleChange}
            className="p-3 border rounded-xl"
          >
            <option>Select Patient</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>
                {p.full_name}
              </option>
            ))}
          </select>

        </div>

        <button
          onClick={allocateBed}
          className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Allocate Bed
        </button>

      </div>
    </div>
  );
}