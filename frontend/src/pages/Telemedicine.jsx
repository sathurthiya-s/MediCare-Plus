import { useEffect, useState } from "react";
import API from "../api/api";

export default function Telemedicine() {

  const [sessions, setSessions] = useState([]);
  const [appointmentId, setAppointmentId] = useState("");

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    const res = await API.get("/telemedicine");
    setSessions(res.data);
  };

  const createSession = async () => {

    await API.post("/telemedicine/", {
      appointment_id: Number(appointmentId)
    });

    setAppointmentId("");
    fetchSessions();
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-6 rounded-2xl shadow-lg">

        <h2 className="text-3xl font-bold">
          Telemedicine Video Consultation
        </h2>

        <p className="opacity-90">
          Online doctor consultation sessions
        </p>

      </div>

      {(role === "DOCTOR" || role === "ADMIN") && (

        <div className="bg-white rounded-2xl shadow p-6">

          <h3 className="font-semibold mb-4">
            Generate Consultation Session
          </h3>

          <div className="flex gap-3">

            <input
              value={appointmentId}
              onChange={(e) =>
                setAppointmentId(e.target.value)
              }
              placeholder="Appointment ID"
              className="flex-1 border rounded-xl p-3"
            />

            <button
              onClick={createSession}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 rounded-xl"
            >
              Generate Session
            </button>

          </div>

        </div>
      )}

      <div className="bg-white rounded-2xl shadow p-6">

        <h3 className="font-semibold mb-5">
          Session History
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          {sessions.map((session) => (

            <div
              key={session.id}
              className="border rounded-2xl p-5 hover:shadow-lg transition"
            >

              <h4 className="font-bold text-lg">
                Session #{session.id}
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Appointment ID: {session.appointment_id}
              </p>

              <p className="text-sm text-gray-500">
                Status: {session.status}
              </p>

              <a
                href={session.meeting_link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl"
              >
                Join Consultation
              </a>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}