import { useEffect, useState } from "react";
import API from "../api/api";

export default function Appointments() {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(false);

  const [rescheduleOpen, setRescheduleOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [newDate, setNewDate] = useState("");

  const [form, setForm] = useState({
    doctor_id: "",
    slot_id: "",
    reason: ""
  });

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  // ================= APPOINTMENTS =================
  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const res = await API.get("/appointments/");
      setAppointments(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ================= DOCTORS =================
  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= SLOTS (FIXED) =================
  const fetchSlots = async (doctorId) => {
    try {
      if (!doctorId) {
        setSlots([]);
        return;
      }

      const res = await API.get(`/slots/available/${doctorId}`);

      console.log("Slots:", res.data);

      setSlots([...res.data]); // 🔥 FORCE RE-RENDER FIX
    } catch (err) {
      console.log(err);
    }
  };

  // ================= DOCTOR CHANGE FIX =================
  const handleDoctorChange = (e) => {
    const value = e.target.value;

    setForm((prev) => ({
      ...prev,
      doctor_id: value,
      slot_id: ""
    }));

    setSlots([]); // 🔥 IMPORTANT RESET

    fetchSlots(value);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ================= BOOK =================
  const bookAppointment = async () => {
    try {
      if (!form.doctor_id || !form.slot_id) {
        alert("Select doctor and slot");
        return;
      }

      setBooking(true);

      await API.post("/appointments/", {
        doctor_id: Number(form.doctor_id),
        slot_id: Number(form.slot_id),
        reason: form.reason
      });

      setForm({ doctor_id: "", slot_id: "", reason: "" });
      setSlots([]);

      fetchAppointments();

      alert("Appointment booked successfully");
    } catch (err) {
      alert(err.response?.data?.detail || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  // ================= CANCEL =================
  const cancelAppointment = async (id) => {
    try {
      await API.put(`/appointments/${id}/cancel`);
      fetchAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= RESCHEDULE =================
  const openReschedule = (appointment) => {
    setSelectedAppointment(appointment);
    setNewDate("");
    setRescheduleOpen(true);
  };

  const confirmReschedule = async () => {
    try {
      if (!newDate) return alert("Select date");

      await API.put(`/appointments/${selectedAppointment.id}/reschedule`, {
        appointment_date: newDate
      });

      setRescheduleOpen(false);
      fetchAppointments();
    } catch (err) {
      console.log(err);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "BOOKED":
        return "bg-blue-100 text-blue-700";
      case "CANCELLED":
        return "bg-red-100 text-red-700";
      case "RESCHEDULED":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 p-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-8 rounded-3xl shadow-xl mb-6">
        <h1 className="text-3xl font-bold">Appointment Center</h1>
        <p className="opacity-90 mt-2">
          Manage bookings, slots & consultations
        </p>
      </div>

      {/* BOOK */}
      <div className="bg-white rounded-3xl shadow-xl p-6 mb-8">

        <h2 className="text-xl font-semibold mb-6">
          Book New Appointment
        </h2>

        <div className="grid md:grid-cols-3 gap-4">

          {/* DOCTOR */}
          <select
            name="doctor_id"
            value={form.doctor_id}
            onChange={handleDoctorChange}
            className="p-3 rounded-2xl border"
          >
            <option value="">Select Doctor</option>
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>
                Dr {doc.full_name} - {doc.specialization}
              </option>
            ))}
          </select>

          {/* SLOT */}
          <select
            name="slot_id"
            value={form.slot_id}
            onChange={handleChange}
            className="p-3 rounded-2xl border"
            disabled={!form.doctor_id}
          >
            <option value="">Select Slot</option>

            {slots.length === 0 ? (
              <option disabled>No slots available</option>
            ) : (
              slots.map((slot) => (
                <option key={slot.id} value={slot.id}>
                  {slot.slot_date} | {slot.start_time} - {slot.end_time}
                </option>
              ))
            )}
          </select>

          {/* REASON */}
          <input
            name="reason"
            value={form.reason}
            onChange={handleChange}
            placeholder="Reason for visit"
            className="p-3 rounded-2xl border"
          />
        </div>

        <button
          onClick={bookAppointment}
          disabled={booking}
          className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-2xl"
        >
          {booking ? "Booking..." : "Book Appointment"}
        </button>
      </div>

      {/* HISTORY */}
      <div className="bg-white rounded-3xl shadow-xl p-6">

        <h2 className="text-xl font-semibold mb-5">
          Appointment History
        </h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <div className="space-y-4">

            {appointments.map((a) => (
              <div
                key={a.id}
                className="p-5 bg-gray-50 rounded-2xl border flex justify-between"
              >

                <div>
                  <h3 className="font-semibold">
                    Appointment #{a.id}
                  </h3>

                  <p>Doctor ID: {a.doctor_id}</p>

                  <p>
                    {new Date(a.appointment_date).toLocaleString()}
                  </p>

                  <p className="text-sm text-gray-500">
                    {a.reason}
                  </p>
                </div>

                <div className="text-right">

                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(a.status)}`}>
                    {a.status}
                  </span>

                  <div className="mt-3 flex gap-2">

                    <button
                      onClick={() => openReschedule(a)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-xl"
                    >
                      Reschedule
                    </button>

                    <button
                      onClick={() => cancelAppointment(a.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded-xl"
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>
        )}
      </div>

      {/* MODAL */}
      {rescheduleOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-3xl w-[400px]">

            <h2 className="text-xl font-bold mb-4">
              Reschedule Appointment
            </h2>

            <input
              type="datetime-local"
              value={newDate}
              onChange={(e) => setNewDate(e.target.value)}
              className="w-full p-3 border rounded-xl mb-4"
            />

            <div className="flex justify-end gap-3">

              <button
                onClick={() => setRescheduleOpen(false)}
                className="px-4 py-2 bg-gray-300 rounded-xl"
              >
                Cancel
              </button>

              <button
                onClick={confirmReschedule}
                className="px-4 py-2 bg-blue-600 text-white rounded-xl"
              >
                Confirm
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
}