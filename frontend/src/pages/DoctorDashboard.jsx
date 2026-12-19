import { useEffect, useState } from "react";
import API from "../api/api";

import {
  FaUserInjured,
  FaCalendarCheck,
  FaFilePrescription,
  FaFileMedical,
  FaUserMd,
  FaArrowUp
} from "react-icons/fa";

export default function DoctorDashboard() {

  const [stats, setStats] = useState({
    patients: 0,
    appointments: 0,
    prescriptions: 0,
    reports: 0,
    recentAppointments: []
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await API.get("/dashboard/doctor");

      setStats({
        patients: res.data.patients || 0,
        appointments: res.data.appointments || 0,
        prescriptions: res.data.prescriptions || 0,
        reports: res.data.reports || 0,
        recentAppointments: res.data.recentAppointments || []
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const cards = [
    {
      title: "Patients",
      value: stats.patients,
      icon: <FaUserInjured />,
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      title: "Appointments",
      value: stats.appointments,
      icon: <FaCalendarCheck />,
      gradient: "from-indigo-500 to-purple-600"
    },
    {
      title: "Prescriptions",
      value: stats.prescriptions,
      icon: <FaFilePrescription />,
      gradient: "from-green-500 to-emerald-600"
    },
    {
      title: "Reports",
      value: stats.reports,
      icon: <FaFileMedical />,
      gradient: "from-orange-500 to-red-500"
    }
  ];

  return (
    <div className="space-y-8">

      {/* HERO */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-cyan-600 to-blue-700 p-8 text-white shadow-2xl">

        <div className="absolute right-0 top-0 opacity-10 text-[220px]">
          <FaUserMd />
        </div>

        <div className="relative z-10">
          <p className="uppercase tracking-widest text-cyan-100 text-sm">
            Healthcare Professional Portal
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Doctor Dashboard
          </h1>

          <p className="mt-3 text-cyan-100 max-w-2xl">
            Manage patients, appointments, prescriptions,
            reports and consultations efficiently.
          </p>
        </div>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100"
          >
            <div className="flex justify-between">

              <div>
                <p className="text-gray-500 text-sm">
                  {card.title}
                </p>

                {loading ? (
                  <div className="h-10 w-20 bg-gray-200 rounded animate-pulse mt-2" />
                ) : (
                  <h2 className="text-4xl font-bold text-gray-800 mt-2">
                    {card.value}
                  </h2>
                )}

                <div className="flex items-center gap-2 mt-4 text-green-600 text-sm">
                  <FaArrowUp />
                  Active
                </div>
              </div>

              <div
                className={`bg-gradient-to-r ${card.gradient} text-white p-4 rounded-2xl text-3xl shadow-lg`}
              >
                {card.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      {/* LOWER SECTION */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Recent Appointments */}
        <div className="bg-white rounded-3xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Recent Appointments
          </h2>

          <div className="space-y-3">

            {stats.recentAppointments.length === 0 ? (
              <p className="text-gray-500">
                No recent appointments found.
              </p>
            ) : (
              stats.recentAppointments.map((appt) => (
                <div
                  key={appt.id}
                  className="flex justify-between items-center bg-gray-50 p-4 rounded-xl"
                >
                  <div>
                    <p className="font-semibold">
                      Appointment #{appt.id}
                    </p>

                    <p className="text-sm text-gray-500">
                      {appt.reason}
                    </p>
                  </div>

                  <span className="text-xs bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    {appt.status}
                  </span>
                </div>
              ))
            )}

          </div>

        </div>

        {/* Activity */}
        <div className="bg-white rounded-3xl shadow-lg p-6">

          <h2 className="text-xl font-bold mb-5">
            Doctor Activity
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between bg-green-50 border border-green-100 p-4 rounded-xl">
              <span>Total Patients</span>
              <span className="font-bold text-green-600">
                {stats.patients}
              </span>
            </div>

            <div className="flex justify-between bg-blue-50 border border-blue-100 p-4 rounded-xl">
              <span>Appointments</span>
              <span className="font-bold text-blue-600">
                {stats.appointments}
              </span>
            </div>

            <div className="flex justify-between bg-purple-50 border border-purple-100 p-4 rounded-xl">
              <span>Prescriptions</span>
              <span className="font-bold text-purple-600">
                {stats.prescriptions}
              </span>
            </div>

            <div className="flex justify-between bg-orange-50 border border-orange-100 p-4 rounded-xl">
              <span>Reports</span>
              <span className="font-bold text-orange-600">
                {stats.reports}
              </span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}