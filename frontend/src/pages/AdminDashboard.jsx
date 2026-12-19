import { useEffect, useState } from "react";
import API from "../api/api";

import {
  FaUserMd,
  FaUsers,
  FaCalendarCheck,
  FaMoneyBillWave,
  FaHospital,
  FaHeartbeat,
  FaArrowUp,
  FaBuilding,
  FaChartLine,
  FaStar
} from "react-icons/fa";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
    revenue: 0,
    analytics: {
      booked: 0,
      completed: 0,
      cancelled: 0,
      rescheduled: 0
    },
    departments: [],
    patient_satisfaction: {
      average_rating: 0,
      satisfaction_percent: 0
    }
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard/admin");

      setStats({
        doctors: res.data.doctors || 0,
        patients: res.data.patients || 0,
        appointments: res.data.appointments || 0,
        revenue: res.data.revenue || 0,
        analytics: res.data.analytics || {
          booked: 0,
          completed: 0,
          cancelled: 0,
          rescheduled: 0
        },
        departments: res.data.department_stats || [],
        patient_satisfaction: res.data.patient_satisfaction || {
          average_rating: 0,
          satisfaction_percent: 0
        }
      });

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    { title: "Doctors", value: stats.doctors, icon: <FaUserMd />, color: "from-cyan-500 to-blue-600" },
    { title: "Patients", value: stats.patients, icon: <FaUsers />, color: "from-green-500 to-emerald-600" },
    { title: "Appointments", value: stats.appointments, icon: <FaCalendarCheck />, color: "from-indigo-500 to-purple-600" },
    { title: "Revenue", value: `₹${stats.revenue}`, icon: <FaMoneyBillWave />, color: "from-orange-500 to-red-500" }
  ];

  const getPercent = (value) =>
    stats.appointments ? Math.round((value / stats.appointments) * 100) : 0;

  const satisfactionScore = stats.patient_satisfaction.satisfaction_percent;

  return (
    <div className="space-y-10 p-2">

      {/* ================= HERO ================= */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-700 via-cyan-600 to-indigo-700 p-10 text-white shadow-2xl">

        <div className="absolute right-0 top-0 opacity-10 text-[260px]">
          <FaHospital />
        </div>

        <div className="relative z-10">
          <h1 className="text-4xl font-bold tracking-tight">
            Advanced Admin Analytics
          </h1>
          <p className="mt-3 text-cyan-100 max-w-2xl text-sm leading-relaxed">
            Real-time hospital intelligence dashboard with revenue tracking,
            department insights, patient satisfaction, and operational analytics.
          </p>
        </div>
      </div>

      {/* ================= KPI CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, i) => (
          <div
            key={i}
            className="bg-white rounded-3xl p-6 shadow-md hover:shadow-2xl transition duration-300 border border-gray-100"
          >

            <p className="text-gray-500 text-sm">{card.title}</p>

            {loading ? (
              <div className="h-10 w-28 bg-gray-200 animate-pulse rounded mt-3" />
            ) : (
              <h2 className="text-3xl font-bold mt-2 text-gray-800">
                {card.value}
              </h2>
            )}

            <div className="flex items-center justify-between mt-6">

              <span className="text-green-600 flex items-center gap-1 text-xs font-semibold">
                <FaArrowUp /> Live
              </span>

              <div className={`p-3 rounded-2xl text-white text-lg bg-gradient-to-r ${card.color}`}>
                {card.icon}
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ================= ANALYTICS GRID ================= */}
      <div className="grid lg:grid-cols-3 gap-6">

        {/* SYSTEM HEALTH */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100">

          <h2 className="font-bold mb-5 flex items-center gap-2 text-gray-800">
            <FaHeartbeat className="text-green-500" />
            System Health
          </h2>

          {["Appointment Service", "Billing Service", "Notification Service"].map((s, i) => (
            <div
              key={i}
              className="flex justify-between items-center p-3 bg-green-50 rounded-xl mb-3"
            >
              <span className="text-sm text-gray-700">{s}</span>
              <span className="text-green-600 font-semibold text-xs">ONLINE</span>
            </div>
          ))}
        </div>

        {/* APPOINTMENT ANALYTICS */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100">

          <h2 className="font-bold mb-5 flex items-center gap-2 text-gray-800">
            <FaChartLine className="text-indigo-600" />
            Appointment Analytics
          </h2>

          {[
            { label: "Booked", value: stats.analytics.booked, color: "bg-blue-500" },
            { label: "Completed", value: stats.analytics.completed, color: "bg-green-500" },
            { label: "Cancelled", value: stats.analytics.cancelled, color: "bg-red-500" },
            { label: "Rescheduled", value: stats.analytics.rescheduled, color: "bg-yellow-500" }
          ].map((item, i) => (
            <div key={i} className="mb-5">

              <div className="flex justify-between text-xs mb-1 text-gray-600">
                <span>{item.label}</span>
                <span>{item.value} ({getPercent(item.value)}%)</span>
              </div>

              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-2 ${item.color} rounded-full`}
                  style={{ width: `${getPercent(item.value)}%` }}
                />
              </div>

            </div>
          ))}
        </div>

        {/* PATIENT SATISFACTION */}
        <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100 text-center">

          <h2 className="font-bold mb-4 flex items-center justify-center gap-2 text-gray-800">
            <FaStar className="text-yellow-500" />
            Patient Satisfaction
          </h2>

          <div className="text-5xl font-extrabold text-green-600">
            {satisfactionScore}%
          </div>

          <p className="text-gray-500 text-sm mt-2">
            Based on completed consultations
          </p>

          <div className="mt-6 bg-gray-200 h-2 rounded-full overflow-hidden">
            <div
              className="h-2 bg-green-500"
              style={{ width: `${satisfactionScore}%` }}
            />
          </div>

        </div>
      </div>

      {/* ================= DEPARTMENTS ================= */}
      <div className="bg-white rounded-3xl p-6 shadow-md border border-gray-100">

        <div className="flex items-center gap-2 mb-5">
          <FaBuilding className="text-cyan-600" />
          <h2 className="font-bold text-lg text-gray-800">
            Department Performance
          </h2>
        </div>

        {stats.departments.length === 0 ? (
          <p className="text-center text-gray-500 py-8">
            No department data available
          </p>
        ) : (
          <table className="w-full text-sm">

            <thead>
              <tr className="text-left border-b text-gray-500">
                <th className="p-3">Department</th>
                <th className="p-3">Doctors</th>
              </tr>
            </thead>

            <tbody>
              {stats.departments.map((d, i) => (
                <tr key={i} className="border-b hover:bg-gray-50 transition">

                  <td className="p-3 font-medium text-gray-700">
                    {d.department}
                  </td>

                  <td className="p-3 font-bold text-cyan-600">
                    {d.doctors}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        )}

      </div>

    </div>
  );
}