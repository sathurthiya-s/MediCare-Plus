import { useEffect, useState } from "react";
import API from "../api/api";

export default function HealthTracker() {

  const [patients, setPatients] = useState([]);
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    patient_id: "",
    weight: "",
    height: "",
    blood_pressure_systolic: "",
    blood_pressure_diastolic: "",
    sugar_level: ""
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

  // ================= LOAD HISTORY =================
  const fetchHealthHistory = async (patientId) => {
    try {
      if (!patientId) {
        setRecords([]);
        return;
      }

      setLoading(true);

      const res = await API.get(`/health/${patientId}`);
      setRecords(res.data);

    } catch (err) {
      console.log(err);
      setRecords([]);
    } finally {
      setLoading(false);
    }
  };

  // ================= INPUT =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= SAVE =================
  const saveRecord = async () => {
    try {
      if (!form.patient_id) {
        alert("Select patient");
        return;
      }

      setSaving(true);

      await API.post("/health/", {
        patient_id: Number(form.patient_id),
        weight: Number(form.weight),
        height: Number(form.height),
        blood_pressure_systolic: Number(form.blood_pressure_systolic),
        blood_pressure_diastolic: Number(form.blood_pressure_diastolic),
        sugar_level: Number(form.sugar_level)
      });

      alert("Health record saved!");

      setForm({
        patient_id: "",
        weight: "",
        height: "",
        blood_pressure_systolic: "",
        blood_pressure_diastolic: "",
        sugar_level: ""
      });

      setRecords([]);

    } catch (err) {
      console.log(err);
      alert("Failed to save");
    } finally {
      setSaving(false);
    }
  };

  // ================= BMI =================
  const calculateBMI = (w, h) => {
    if (!w || !h) return 0;
    return (w / ((h / 100) ** 2)).toFixed(1);
  };

  // ================= STATUS =================
  const getBPStatus = (sys) => {
    if (sys >= 140) return "text-red-600";
    if (sys >= 120) return "text-yellow-600";
    return "text-green-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-emerald-600 to-blue-600 text-white p-6 rounded-3xl shadow-xl mb-6">
        <h1 className="text-2xl font-bold">Patient Health Tracker</h1>
        <p className="opacity-90 mt-1">
          Monitor vitals, BMI & health analytics in real time
        </p>
      </div>

      {/* FORM CARD */}
      <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">

        <h2 className="text-lg font-semibold mb-5">
          ➕ Add Health Record
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          {/* PATIENT */}
          <select
            name="patient_id"
            value={form.patient_id}
            onChange={(e) => {
              handleChange(e);
              fetchHealthHistory(e.target.value);
            }}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
          >
            <option value="">Select Patient</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>
                {p.full_name}
              </option>
            ))}
          </select>

          <input name="weight" placeholder="Weight (kg)" value={form.weight} onChange={handleChange}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />

          <input name="height" placeholder="Height (cm)" value={form.height} onChange={handleChange}
            className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />

          <input name="blood_pressure_systolic" placeholder="BP Systolic" value={form.blood_pressure_systolic}
            onChange={handleChange} className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />

          <input name="blood_pressure_diastolic" placeholder="BP Diastolic" value={form.blood_pressure_diastolic}
            onChange={handleChange} className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />

          <input name="sugar_level" placeholder="Sugar Level" value={form.sugar_level}
            onChange={handleChange} className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-400 outline-none" />

        </div>

        <button
          onClick={saveRecord}
          disabled={saving}
          className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl shadow-md transition"
        >
          {saving ? "Saving..." : "Save Health Record"}
        </button>

      </div>

      {/* HISTORY */}
      <div className="bg-white rounded-3xl shadow-lg p-6">

        <h2 className="text-lg font-semibold mb-5">
          📊 Health History
        </h2>

        {loading ? (
          <div className="text-center py-10 text-gray-500">
            Loading health records...
          </div>
        ) : records.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No health records found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {records.map((r) => (
              <div
                key={r.id}
                className="bg-gradient-to-br from-white to-gray-50 border rounded-2xl p-5 shadow-sm hover:shadow-md transition"
              >

                <div className="flex justify-between">

                  <div>

                    <p className="font-semibold text-gray-700">
                      💪 {r.weight} kg | 📏 {r.height} cm
                    </p>

                    <p className={`font-medium ${getBPStatus(r.blood_pressure_systolic)}`}>
                      ❤️ BP: {r.blood_pressure_systolic}/{r.blood_pressure_diastolic}
                    </p>

                    <p>🍬 Sugar: {r.sugar_level}</p>

                    <p className="font-bold text-blue-600">
                      BMI: {calculateBMI(r.weight, r.height)}
                    </p>

                  </div>

                  <div className="text-xs text-gray-500 text-right">
                    {new Date(r.recorded_at).toLocaleString()}
                  </div>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

    </div>
  );
}