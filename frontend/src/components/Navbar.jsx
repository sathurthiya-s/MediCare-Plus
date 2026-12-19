import { useEffect, useState } from "react";
import API from "../api/api";
import { FaBell, FaUserCircle } from "react-icons/fa";

export default function Navbar() {

  const role = localStorage.getItem("role");

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  // FETCH NOTIFICATIONS
  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications");
      setNotifications(res.data);
    } catch (err) {
      console.error("Notification Error:", err);
    }
  };

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(() => {
      fetchNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const unreadCount = notifications.filter(
    (n) => !n.read
  ).length;

  // MARK AS READ
  const markAsRead = async (id) => {
    try {
      await API.put(`/notifications/${id}/read`);
      fetchNotifications();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white border-b shadow-sm px-8 py-4 flex items-center justify-between relative">

      {/* LEFT */}
      <div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
          MediCare Plus
        </h1>

        <p className="text-xs text-gray-500">
          Hospital & Appointment Management Platform
        </p>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">

        {/* NOTIFICATION BELL */}
        <div className="relative">

          <button
            onClick={() => setOpen(!open)}
            className="relative w-11 h-11 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center"
          >
            <FaBell className="text-gray-700 text-lg" />

            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[22px] h-[22px] flex items-center justify-center bg-red-600 text-white text-xs rounded-full font-bold shadow">
                {unreadCount}
              </span>
            )}
          </button>

          {/* DROPDOWN */}
          {open && (
            <div className="absolute right-0 top-14 w-96 bg-white rounded-2xl shadow-2xl border z-50 overflow-hidden">

              {/* HEADER */}
              <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white p-4">

                <div className="flex items-center justify-between">

                  <h3 className="font-semibold text-lg">
                    Notifications
                  </h3>

                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs">
                    {notifications.length} Total
                  </span>

                </div>

              </div>

              {/* LIST */}
              <div className="max-h-[420px] overflow-y-auto">

                {notifications.length === 0 ? (
                  <div className="p-8 text-center">

                    <div className="text-5xl mb-3">
                      🔔
                    </div>

                    <p className="text-gray-500">
                      No notifications available
                    </p>

                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={`p-4 border-b cursor-pointer transition hover:bg-gray-50 ${
                        !n.read
                          ? "bg-cyan-50"
                          : "bg-white"
                      }`}
                    >
                      <div className="flex justify-between items-start">

                        <div>

                          <h4 className="font-semibold text-gray-800">
                            {n.title}
                          </h4>

                          <p className="text-sm text-gray-600 mt-1">
                            {n.message}
                          </p>

                          <p className="text-xs text-gray-400 mt-2">
                            {new Date(
                              n.created_at
                            ).toLocaleString()}
                          </p>

                        </div>

                        {!n.read && (
                          <span className="w-3 h-3 rounded-full bg-cyan-500 mt-1"></span>
                        )}

                      </div>
                    </div>
                  ))
                )}

              </div>

            </div>
          )}

        </div>

        {/* ROLE CARD */}
        <div className="flex items-center gap-3 bg-gradient-to-r from-cyan-50 to-blue-50 border border-cyan-100 px-4 py-2 rounded-2xl">

          <div className="w-10 h-10 rounded-full bg-cyan-600 text-white flex items-center justify-center">
            <FaUserCircle className="text-xl" />
          </div>

          <div>
            <p className="text-xs text-gray-500">
              Logged in as
            </p>

            <p className="font-semibold text-cyan-700">
              {role}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}