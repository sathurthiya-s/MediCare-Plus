import { useEffect, useState } from "react";
import API from "../api/api";

import {
  FaCalendarAlt,
  FaClock,
  FaUserMd,
  FaPlus,
  FaMoneyBillWave,
} from "react-icons/fa";

export default function DoctorSchedule() {
  const [schedules, setSchedules] = useState([]);

  const [form, setForm] = useState({
    doctor_id: "",
    day: "",
    start_time: "",
    end_time: "",
    slot_duration: "",
  });

  useEffect(() => {
    fetchSchedules();
  }, []);

  const fetchSchedules = async () => {
    try {
      const res = await API.get("/doctor-schedules/");
      setSchedules(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

 const createSchedule = async () => {
  if (
    !form.doctor_id ||
    !form.day ||
    !form.start_time ||
    !form.end_time ||
    !form.slot_duration
  ) {
    alert("Please fill all fields");
    return;
  }

  try {
    await API.post("/doctor-schedules/", {
      doctor_id: parseInt(form.doctor_id),
      day: form.day,
      start_time: form.start_time,
      end_time: form.end_time,
      slot_duration: parseInt(form.slot_duration),
    });

    alert("Schedule created successfully");

    setForm({
      doctor_id: "",
      day: "",
      start_time: "",
      end_time: "",
      slot_duration: "",
    });

    fetchSchedules();
  } catch (error) {
    console.log(error);
    alert("Failed to create schedule");
  }
};

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 text-white p-8 rounded-3xl shadow-xl">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FaCalendarAlt />
          Doctor Schedule Management
        </h1>

        <p className="mt-2 text-cyan-100">
          Weekly scheduling and slot management
        </p>
      </div>

      {/* CREATE FORM */}
      <div className="bg-white p-6 rounded-3xl shadow-lg">
        <h2 className="font-bold text-xl mb-5">
          Create Doctor Schedule
        </h2>

        <div className="grid md:grid-cols-5 gap-4">
          <input
            name="doctor_id"
            placeholder="Doctor ID"
            value={form.doctor_id}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <select
            name="day"
            value={form.day}
            onChange={handleChange}
            className="border rounded-xl p-3"
          >
            <option value="">Select Day</option>

            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
            <option>Sunday</option>
          </select>

          <input
            type="time"
            name="start_time"
            value={form.start_time}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="time"
            name="end_time"
            value={form.end_time}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />

          <input
            type="number"
            name="slot_duration"
            placeholder="Slot Duration"
            value={form.slot_duration}
            onChange={handleChange}
            className="border rounded-xl p-3"
          />
        </div>

        <button
          onClick={createSchedule}
          className="mt-5 bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FaPlus />
          Create Schedule
        </button>
      </div>

      {/* SCHEDULE LIST */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
       {schedules.map((schedule) => (
  <div
    key={schedule.id}
    className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
  >
    {/* TOP HEADER */}
    <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 p-6 text-white">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
          <FaUserMd className="text-3xl" />
        </div>

        <div>
          <h2 className="text-xl font-bold">
            {schedule.doctor_name}
          </h2>

          <p className="text-cyan-100">
            {schedule.specialization}
          </p>
        </div>
      </div>
    </div>

    {/* CONTENT */}
    <div className="p-6">

      <div className="flex items-center gap-3 mb-4">
        <FaCalendarAlt className="text-cyan-600" />
        <span className="font-semibold">
          {schedule.day}
        </span>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <FaClock className="text-blue-600" />
        <span>
          {schedule.start_time} - {schedule.end_time}
        </span>
      </div>

      <div className="bg-cyan-50 border border-cyan-100 rounded-xl p-3 mb-5">
        <p className="text-cyan-700 font-medium">
          {schedule.slot_duration} Minute Slots
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 border-t pt-5">

        <div>
          <p className="text-gray-500 text-sm">
            Experience
          </p>

          <p className="font-bold text-lg">
            {schedule.experience || 0} Years
          </p>
        </div>

        <div>
          <p className="text-gray-500 text-sm">
            Consultation Fee
          </p>

          <p className="font-bold text-lg text-green-600 flex items-center gap-1">
            <FaMoneyBillWave />
            ₹{schedule.consultation_fee || 0}
          </p>
        </div>

      </div>

      <div className="mt-5">
        <span
          className={`px-4 py-2 rounded-full text-xs font-semibold ${
            schedule.is_active
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {schedule.is_active
            ? "Available for Booking"
            : "Unavailable"}
        </span>
      </div>

    </div>
  </div>
))}
      </div>
    </div>
  );
}