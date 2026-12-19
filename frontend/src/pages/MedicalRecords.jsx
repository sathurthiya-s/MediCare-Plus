import { useEffect, useState } from "react";
import API from "../api/api";

export default function MedicalRecords() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    patient_id: "",
    title: "",
    diagnosis: "",
    treatment: ""
  });

  useEffect(() => {
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    const res = await API.get("/medical-records");
    setRecords(res.data);
  };

  const createRecord = async () => {
    await API.post("/medical-records", form);
    setForm({
      patient_id: "",
      title: "",
      diagnosis: "",
      treatment: ""
    });
    fetchRecords();
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-500 text-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold">Medical Records Management</h2>
        <p className="text-sm opacity-90">
          Store and manage patient medical history
        </p>
      </div>

      {/* CREATE RECORD */}
      <div className="bg-white p-6 rounded-2xl shadow space-y-4">

        <h3 className="font-semibold text-gray-700">
          Add New Medical Record
        </h3>

        <input
          placeholder="Patient ID"
          className="w-full border p-3 rounded-xl"
          value={form.patient_id}
          onChange={(e) =>
            setForm({ ...form, patient_id: e.target.value })
          }
        />

        <input
          placeholder="Title (e.g. Fever, Checkup)"
          className="w-full border p-3 rounded-xl"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <textarea
          placeholder="Diagnosis"
          className="w-full border p-3 rounded-xl"
          rows="3"
          value={form.diagnosis}
          onChange={(e) =>
            setForm({ ...form, diagnosis: e.target.value })
          }
        />

        <textarea
          placeholder="Treatment"
          className="w-full border p-3 rounded-xl"
          rows="3"
          value={form.treatment}
          onChange={(e) =>
            setForm({ ...form, treatment: e.target.value })
          }
        />

        <button
          onClick={createRecord}
          className="bg-green-600 text-white px-5 py-2 rounded-xl hover:bg-green-700"
        >
          Save Record
        </button>
      </div>

      {/* RECORD LIST */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <h3 className="font-semibold text-gray-700 mb-4">
          Medical History
        </h3>

        {records.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No medical records found
          </div>
        ) : (
          <div className="space-y-4">

            {records.map((r) => (
              <div
                key={r.id}
                className="border p-4 rounded-xl bg-gray-50 hover:shadow-md transition"
              >

                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-gray-800">
                    {r.title}
                  </h4>

                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full">
                    Patient #{r.patient_id}
                  </span>
                </div>

                <p className="text-sm mt-2 text-gray-600">
                  <b>Diagnosis:</b> {r.diagnosis}
                </p>

                <p className="text-sm text-gray-600">
                  <b>Treatment:</b> {r.treatment}
                </p>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}