import { useEffect, useState } from "react";
import API from "../api/api";

import {
  FaShieldAlt,
  FaUser,
  FaHistory,
  FaDesktop
} from "react-icons/fa";

export default function AuditLogs() {

  const [logs, setLogs] = useState([]);

  const [summary, setSummary] = useState({
    total_logs: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {

    const logsRes =
      await API.get("/audit-logs/");

    const summaryRes =
      await API.get("/audit-logs/summary");

    setLogs(logsRes.data);
    setSummary(summaryRes.data);
  };

  return (
    <div className="space-y-8">

      <div className="bg-gradient-to-r from-indigo-700 via-purple-700 to-pink-700 p-8 rounded-3xl text-white shadow-xl">

        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FaShieldAlt />
          Audit Logs & Activity Tracking
        </h1>

        <p className="mt-2 text-purple-100">
          Security auditing and user activity monitoring
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-3xl shadow-lg">
          <p className="text-gray-500">
            Total Activities
          </p>

          <h2 className="text-4xl font-bold text-indigo-600">
            {summary.total_logs}
          </h2>
        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg overflow-hidden">

        <div className="p-6 border-b">
          <h2 className="font-bold text-xl">
            User Activity History
          </h2>
        </div>

        <table className="w-full">

          <thead className="bg-gray-50">

            <tr>
              <th className="p-4 text-left">
                User
              </th>

              <th className="p-4 text-left">
                Activity
              </th>

              <th className="p-4 text-left">
                Module
              </th>

              <th className="p-4 text-left">
                IP Address
              </th>

              <th className="p-4 text-left">
                Date
              </th>
            </tr>

          </thead>

          <tbody>

            {logs.map((log) => (

              <tr
                key={log.id}
                className="border-t hover:bg-gray-50"
              >

                <td className="p-4">
                  #{log.user_id}
                </td>

                <td className="p-4">
                  {log.activity}
                </td>

                <td className="p-4">
                  {log.module}
                </td>

                <td className="p-4">
                  {log.ip_address}
                </td>

                <td className="p-4">
                  {new Date(
                    log.created_at
                  ).toLocaleString()}
                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}