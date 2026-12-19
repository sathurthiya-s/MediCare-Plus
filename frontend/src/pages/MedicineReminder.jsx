import { useEffect, useState } from "react";
import API from "../api/api";

export default function MedicineReminder() {

  const [patients, setPatients] = useState([]);
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    patient_id: "",
    medicine_name: "",
    dosage: "",
    time_to_take: ""
  });

  // ================= LOAD PATIENTS =================
  useEffect(() => {
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients");
      setPatients(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= LOAD REMINDERS =================
  const fetchReminders = async (patientId) => {
    try {
      if (!patientId) {
        setReminders([]);
        return;
      }

      setLoading(true);

      const res = await API.get(`/medicines/${patientId}`);

      console.log("REMINDER DATA:", res.data);

      setReminders(Array.isArray(res.data) ? res.data : []);

    } catch (err) {
      console.log(err);
      setReminders([]);
    } finally {
      setLoading(false);
    }
  };

  // ================= INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SAVE =================
  const saveReminder = async () => {
    try {
      if (!form.patient_id) return alert("Select patient");

      setSaving(true);

      await API.post("/medicines/", {
        patient_id: Number(form.patient_id),
        medicine_name: form.medicine_name,
        dosage: form.dosage,
        time_to_take: form.time_to_take
      });

      alert("Medicine Reminder Added ✔");

      setForm({
        patient_id: "",
        medicine_name: "",
        dosage: "",
        time_to_take: ""
      });

      // 🔥 IMPORTANT FIX (AUTO REFRESH)
      fetchReminders(form.patient_id);

    } catch (err) {
      console.log(err);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  // ================= MARK TAKEN =================
  const markTaken = async (id) => {
    try {
      await API.put(`/medicines/${id}/taken`);
      fetchReminders(form.patient_id);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 text-white p-6 rounded-3xl shadow-xl mb-6">
        <h1 className="text-2xl font-bold">💊 Medicine Reminder System</h1>
        <p className="opacity-90">Schedule & track patient medication</p>
      </div>

      {/* FORM */}
      <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">

        <h2 className="text-lg font-semibold mb-5">➕ Add Medicine Reminder</h2>

        <div className="grid md:grid-cols-4 gap-4">

          <select
            name="patient_id"
            value={form.patient_id}
            onChange={(e) => {
              handleChange(e);
              fetchReminders(e.target.value);
            }}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-purple-400"
          >
            <option value="">Select Patient</option>
            {patients.map(p => (
              <option key={p.id} value={p.id}>
                {p.full_name}
              </option>
            ))}
          </select>

          <input
            name="medicine_name"
            placeholder="Medicine Name"
            value={form.medicine_name}
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            name="dosage"
            placeholder="Dosage (e.g 1-0-1)"
            value={form.dosage}
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

          <input
            type="time"
            name="time_to_take"
            value={form.time_to_take}
            onChange={handleChange}
            className="p-3 border rounded-xl"
          />

        </div>

        <button
          onClick={saveReminder}
          disabled={saving}
          className="mt-5 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl"
        >
          {saving ? "Saving..." : "Save Reminder"}
        </button>
      </div>

      {/* HISTORY */}
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h2 className="text-lg font-semibold mb-5">📋 Reminder History</h2>

        {loading ? (
          <p className="text-center py-10">Loading...</p>
        ) : reminders.length === 0 ? (
          <p className="text-center text-gray-400 py-10">
            No reminders found
          </p>
        ) : (
          <div className="space-y-4">

            {reminders.map(r => (
              <div
                key={r.id}
                className="flex justify-between items-center p-5 border rounded-2xl bg-gray-50 hover:shadow-md transition"
              >

                <div>
                  <h3 className="font-bold text-lg">
                    💊 {r.medicine_name}
                  </h3>

                  <p className="text-gray-600">
                    Dosage: {r.dosage}
                  </p>

                  <p className="text-gray-500">
                    Time: {r.time_to_take}
                  </p>

                  <span className={`text-sm font-medium ${r.is_taken ? "text-green-600" : "text-red-500"}`}>
                    {r.is_taken ? "Taken ✔" : "Pending ⏳"}
                  </span>
                </div>

                {!r.is_taken && (
                  <button
                    onClick={() => markTaken(r.id)}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
                  >
                    Mark Taken
                  </button>
                )}

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}