import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaCalendarCheck,
  FaFilePrescription,
  FaFlask,
  FaBell,
  FaArrowUp
} from "react-icons/fa";

export default function PatientDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [prescriptions, setPrescriptions] = useState([]);
  const [labs, setLabs] = useState([]);
  const [notifications, setNotifications] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const [
        appointmentsRes,
        prescriptionsRes,
        labsRes,
        notificationsRes
      ] = await Promise.all([
        API.get("/appointments"),
        API.get("/prescriptions"),
        API.get("/labs"),
        API.get("/notifications")
      ]);

      setAppointments(appointmentsRes.data);
      setPrescriptions(prescriptionsRes.data);
      setLabs(labsRes.data);
      setNotifications(notificationsRes.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const unreadNotifications =
    notifications.filter((n) => !n.read).length;

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <div className="h-12 w-12 border-4 border-green-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 text-white p-8 shadow-2xl">

        <div className="absolute right-0 top-0 w-72 h-72 bg-white/10 rounded-full -translate-y-20 translate-x-20"></div>

        <div className="relative z-10">
          <h1 className="text-4xl font-bold">
            Patient Dashboard
          </h1>

          <p className="mt-3 text-green-100 text-lg">
            Manage appointments, prescriptions,
            reports and healthcare activities.
          </p>
        </div>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        <DashboardCard
          title="Appointments"
          value={appointments.length}
          icon={<FaCalendarCheck />}
          color="green"
        />

        <DashboardCard
          title="Prescriptions"
          value={prescriptions.length}
          icon={<FaFilePrescription />}
          color="blue"
        />

        <DashboardCard
          title="Lab Reports"
          value={labs.length}
          icon={<FaFlask />}
          color="purple"
        />

        <DashboardCard
          title="Notifications"
          value={unreadNotifications}
          icon={<FaBell />}
          color="orange"
        />

      </div>

      {/* LOWER SECTION */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* RECENT APPOINTMENTS */}
        <div className="bg-white rounded-3xl shadow-xl p-6">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold text-gray-800">
              Recent Appointments
            </h2>

            <span className="text-sm text-green-600 font-medium">
              {appointments.length} Total
            </span>
          </div>

          {appointments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No appointments available
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.slice(0, 5).map((appt) => (
                <div
                  key={appt.id}
                  className="border rounded-2xl p-4 hover:bg-gray-50 transition"
                >
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-semibold">
                        Appointment #{appt.id}
                      </h3>

                      <p className="text-sm text-gray-500 mt-1">
                        {appt.reason}
                      </p>
                    </div>

                    <span
                      className={`px-3 py-1 text-xs rounded-full font-medium ${
                        appt.status === "BOOKED"
                          ? "bg-green-100 text-green-700"
                          : appt.status === "RESCHEDULED"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {appt.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* HEALTH SUMMARY */}
        <div className="bg-white rounded-3xl shadow-xl p-6">

          <h2 className="text-xl font-bold mb-6 text-gray-800">
            Healthcare Summary
          </h2>

          <div className="space-y-5">

            <SummaryItem
              title="Appointments"
              value={appointments.length}
            />

            <SummaryItem
              title="Prescriptions"
              value={prescriptions.length}
            />

            <SummaryItem
              title="Lab Reports"
              value={labs.length}
            />

            <SummaryItem
              title="Unread Notifications"
              value={unreadNotifications}
            />

          </div>

          <div className="mt-8 bg-green-50 border border-green-100 rounded-2xl p-5">

            <div className="flex items-center gap-3">
              <FaArrowUp className="text-green-600" />

              <div>
                <h3 className="font-semibold text-green-700">
                  Health Activity Status
                </h3>

                <p className="text-sm text-green-600">
                  All healthcare records are up to date.
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

function DashboardCard({
  title,
  value,
  icon,
  color
}) {
  const colors = {
    green: "from-green-500 to-emerald-600",
    blue: "from-blue-500 to-cyan-600",
    purple: "from-purple-500 to-indigo-600",
    orange: "from-orange-500 to-red-500"
  };

  return (
    <div
      className={`bg-gradient-to-r ${colors[color]} text-white rounded-3xl p-6 shadow-xl`}
    >
      <div className="flex justify-between items-center">

        <div>
          <p className="text-white/80 text-sm">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {value}
          </h2>
        </div>

        <div className="text-4xl opacity-90">
          {icon}
        </div>

      </div>
    </div>
  );
}

function SummaryItem({ title, value }) {
  return (
    <div className="flex justify-between items-center border-b pb-3">
      <span className="text-gray-600">
        {title}
      </span>

      <span className="font-bold text-lg">
        {value}
      </span>
    </div>
  );
}