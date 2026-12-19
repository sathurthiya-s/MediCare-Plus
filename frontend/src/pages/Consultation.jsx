import { useEffect, useState } from "react";
import API from "../api/api";

export default function Consultation() {
  const [consultations, setConsultations] = useState([]);
  const [appointments, setAppointments] = useState([]);

  const [form, setForm] = useState({ appointment_id: "" });

  // 🔥 MODAL STATES
  const [showModal, setShowModal] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const [noteForm, setNoteForm] = useState({
    notes: "",
    prescription: ""
  });

  useEffect(() => {
    fetchConsultations();
    fetchAppointments();
  }, []);

  // ---------------- FETCH ----------------
  const fetchConsultations = async () => {
    const res = await API.get("/consultations");
    setConsultations(res.data);
  };

  const fetchAppointments = async () => {
    const res = await API.get("/appointments/");
    setAppointments(res.data);
  };

  // ---------------- START ----------------
  const startConsultation = async () => {
    await API.post("/consultations/", form);
    setForm({ appointment_id: "" });
    fetchConsultations();
  };

  // ---------------- OPEN MODAL ----------------
  const openModal = (id) => {
    setSelectedId(id);
    setShowModal(true);
  };

  // ---------------- SAVE NOTES ----------------
  const saveConsultation = async () => {
    await API.put(`/consultations/${selectedId}`, noteForm);

    setShowModal(false);
    setSelectedId(null);
    setNoteForm({ notes: "", prescription: "" });

    fetchConsultations();
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold">Online Consultation System</h2>
        <p className="text-sm opacity-90">
          Doctor notes, prescriptions & patient consultation management
        </p>
      </div>

      {/* START CONSULTATION */}
      <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Start New Consultation
        </h3>

        <div className="flex flex-col md:flex-row gap-4">

          <select
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-purple-400 outline-none"
            value={form.appointment_id}
            onChange={(e) =>
              setForm({ appointment_id: e.target.value })
            }
          >
            <option value="">Select Appointment</option>
            {appointments.map((a) => (
              <option key={a.id} value={a.id}>
                Appointment #{a.id}
              </option>
            ))}
          </select>

          <button
            onClick={startConsultation}
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl shadow-md transition"
          >
            Start Consultation
          </button>

        </div>
      </div>

      {/* CONSULTATION LIST */}
      <div className="bg-white p-6 rounded-2xl shadow-md">

        <h3 className="text-lg font-semibold text-gray-700 mb-5">
          Active Consultations
        </h3>

        {consultations.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            No consultations found
          </div>
        ) : (
          <div className="space-y-4">

            {consultations.map((c) => (
              <div
                key={c.id}
                className="border rounded-2xl p-5 flex flex-col md:flex-row justify-between gap-4 hover:shadow-lg transition bg-gray-50"
              >

                {/* LEFT */}
                <div className="space-y-2">

                  <div className="flex items-center gap-3">
                    <p className="font-semibold text-gray-800 text-lg">
                      Consultation #{c.id}
                    </p>

                    <span className={`text-xs px-3 py-1 rounded-full ${
                      c.status === "ONGOING"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-green-100 text-green-700"
                    }`}>
                      {c.status}
                    </span>
                  </div>

                  {/* NOTES */}
                  <div className="bg-white p-3 rounded-xl border">
                    <p className="text-xs text-gray-500">Doctor Notes</p>
                    <p className="text-sm text-gray-700">
                      {c.notes || "No notes added yet"}
                    </p>
                  </div>

                  {/* PRESCRIPTION */}
                  <div className="bg-white p-3 rounded-xl border">
                    <p className="text-xs text-gray-500">Prescription</p>
                    <p className="text-sm text-gray-700">
                      {c.prescription || "No prescription added yet"}
                    </p>
                  </div>

                </div>

                {/* ACTIONS */}
                <div className="flex md:flex-col gap-2 justify-end">

                  <button
                    onClick={() => openModal(c.id)}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl text-sm shadow"
                  >
                    Add Notes
                  </button>

                  <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-xl text-sm shadow">
                    Mark Complete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>

      {/* 🔥 MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">

          <div className="bg-white w-[500px] rounded-2xl shadow-xl p-6 space-y-4">

            <h2 className="text-xl font-bold text-gray-700">
              Add Consultation Notes
            </h2>

            {/* NOTES */}
            <div>
              <label className="text-sm text-gray-600">Doctor Notes</label>
              <textarea
                rows="4"
                className="w-full border p-3 rounded-xl mt-1 focus:ring-2 focus:ring-blue-400"
                value={noteForm.notes}
                onChange={(e) =>
                  setNoteForm({ ...noteForm, notes: e.target.value })
                }
              />
            </div>

            {/* PRESCRIPTION */}
            <div>
              <label className="text-sm text-gray-600">Prescription</label>
              <textarea
                rows="4"
                className="w-full border p-3 rounded-xl mt-1 focus:ring-2 focus:ring-green-400"
                value={noteForm.prescription}
                onChange={(e) =>
                  setNoteForm({ ...noteForm, prescription: e.target.value })
                }
              />
            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-3">

              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 rounded-xl bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={saveConsultation}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}