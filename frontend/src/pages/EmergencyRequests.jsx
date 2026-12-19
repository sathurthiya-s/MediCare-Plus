import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaAmbulance,
  FaClock,
  FaSyncAlt
} from "react-icons/fa";

export default function EmergencyRequests() {

  const [requests, setRequests] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    patient_id: "",
    emergency_type: "",
    description: "",
    priority: "LOW"
  });

  // ================= FETCH =================
  const fetchRequests = async () => {
    try {
      setLoading(true);
      const res = await API.get("/emergency-requests/");
      setRequests(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients/list");
      setPatients(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchRequests();
    fetchPatients();
  }, []);

  // ================= SUBMIT =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      patient_id: Number(form.patient_id),
      emergency_type: form.emergency_type.trim(),
      description: form.description.trim(),
      priority: form.priority
    };

    if (!payload.patient_id || !payload.emergency_type || !payload.description) {
      alert("Fill all fields");
      return;
    }

    try {
      setSubmitting(true);

      await API.post("/emergency-requests/", payload);

      setForm({
        patient_id: "",
        emergency_type: "",
        description: "",
        priority: "LOW"
      });

      fetchRequests();

    } catch (err) {
      console.log(err.response?.data);
      alert("Backend rejected request");
    } finally {
      setSubmitting(false);
    }
  };

  // ================= STATUS UPDATE =================
  const updateStatus = async (id, status) => {
    try {
      await API.put(`/emergency-requests/${id}`, { status });
      fetchRequests();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= UI COLORS =================
  const priorityColor = {
    LOW: "bg-green-100 text-green-700",
    MEDIUM: "bg-yellow-100 text-yellow-700",
    HIGH: "bg-orange-100 text-orange-700",
    CRITICAL: "bg-red-100 text-red-700"
  };

  const statusColor = {
    PENDING: "bg-yellow-100 text-yellow-700",
    IN_PROGRESS: "bg-blue-100 text-blue-700",
    COMPLETED: "bg-green-100 text-green-700"
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">

      {/* HEADER */}
      <div className="bg-red-600 text-white p-5 rounded-2xl flex items-center gap-3 mb-6 shadow">
        <FaAmbulance className="text-3xl" />
        <div>
          <h1 className="text-xl font-bold">Emergency Request Center</h1>
          <p className="text-sm opacity-90">Real-time emergency monitoring</p>
        </div>
      </div>

      {/* FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow grid md:grid-cols-4 gap-4 mb-6">

        <select
          value={form.patient_id}
          onChange={(e) => setForm({ ...form, patient_id: e.target.value })}
          className="border p-3 rounded-xl"
        >
          <option>Select Patient</option>
          {patients.map(p => (
            <option key={p.id} value={p.id}>{p.full_name}</option>
          ))}
        </select>

        <input
          placeholder="Emergency Type"
          value={form.emergency_type}
          onChange={(e) => setForm({ ...form, emergency_type: e.target.value })}
          className="border p-3 rounded-xl"
        />

        <select
          value={form.priority}
          onChange={(e) => setForm({ ...form, priority: e.target.value })}
          className="border p-3 rounded-xl"
        >
          <option>LOW</option>
          <option>MEDIUM</option>
          <option>HIGH</option>
          <option>CRITICAL</option>
        </select>

        <button
          type="submit"
          className="bg-red-600 text-white rounded-xl"
        >
          {submitting ? "Submitting..." : "Submit"}
        </button>

        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="border p-3 rounded-xl md:col-span-4"
        />
      </form>

      {/* LIST */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="flex items-center gap-2 font-bold mb-4">
          <FaClock /> Live Requests
        </h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          requests.map(r => (
            <div key={r.id} className="border p-4 rounded-xl mb-3 flex justify-between">

              <div>
                <h3 className="font-bold">{r.emergency_type}</h3>
                <p>Patient ID: {r.patient_id}</p>
                <p className="text-gray-500">{r.description}</p>

                <div className="flex gap-2 mt-2">
                  <span className={`px-2 py-1 rounded ${priorityColor[r.priority]}`}>
                    {r.priority}
                  </span>

                  <span className={`px-2 py-1 rounded ${statusColor[r.status]}`}>
                    {r.status}
                  </span>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => updateStatus(r.id, "IN_PROGRESS")}
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                  Start
                </button>

                <button
                  onClick={() => updateStatus(r.id, "COMPLETED")}
                  className="bg-green-500 text-white px-3 py-1 rounded"
                >
                  Done
                </button>
              </div>

            </div>
          ))
        )}
      </div>

    </div>
  );
}