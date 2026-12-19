import { useEffect, useState } from "react";
import API from "../api/api";

export default function Billing() {
  const [bills, setBills] = useState([]);
  const [form, setForm] = useState({
    patient_id: "",
    amount: "",
    description: ""
  });

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchBills();
  }, []);

  const fetchBills = async () => {
    const res = await API.get("/billing");
    setBills(res.data);
  };

  const createBill = async () => {
    await API.post("/billing", {
      patient_id: Number(form.patient_id),
      amount: Number(form.amount),
      description: form.description
    });

    setForm({ patient_id: "", amount: "", description: "" });
    fetchBills();
  };

  const payBill = async (id) => {
    await API.put(`/billing/${id}/pay`);
    fetchBills();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 p-6">

      {/* HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-emerald-600 via-green-600 to-teal-500 text-white p-8 rounded-3xl shadow-xl mb-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]"></div>

        <h2 className="text-4xl font-extrabold tracking-tight">
          Billing & Payments
        </h2>
        <p className="mt-2 text-sm opacity-90">
          Generate invoices, manage payments, and track billing history in real-time
        </p>
      </div>

      {/* CREATE BILL */}
      {(role === "DOCTOR" || role === "ADMIN") && (
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-3xl shadow-lg mb-6">

          <h3 className="text-xl font-semibold text-gray-800 mb-5">
            Generate New Bill
          </h3>

          <div className="grid md:grid-cols-3 gap-5">

            <input
              placeholder="Patient ID"
              className="w-full border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 p-3 rounded-xl outline-none transition"
              value={form.patient_id}
              onChange={(e) =>
                setForm({ ...form, patient_id: e.target.value })
              }
            />

            <input
              placeholder="Amount (₹)"
              className="w-full border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 p-3 rounded-xl outline-none transition"
              value={form.amount}
              onChange={(e) =>
                setForm({ ...form, amount: e.target.value })
              }
            />

            <input
              placeholder="Description"
              className="w-full border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-100 p-3 rounded-xl outline-none transition"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
            />

          </div>

          <button
            onClick={createBill}
            className="mt-5 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-700 hover:to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md transition transform hover:scale-[1.02]"
          >
            + Generate Bill
          </button>

        </div>
      )}

      {/* BILL HISTORY */}
      <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-3xl shadow-lg">

        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-semibold text-gray-800">
            Billing History
          </h3>

          <span className="text-sm text-gray-500">
            Total Bills: {bills.length}
          </span>
        </div>

        <div className="space-y-4">

          {bills.map((b) => (
            <div
              key={b.id}
              className="group border border-gray-100 hover:border-green-200 transition p-5 rounded-2xl bg-gradient-to-r from-white to-gray-50 flex justify-between items-center shadow-sm hover:shadow-md"
            >

              <div className="space-y-1">
                <p className="font-bold text-gray-800 text-lg">
                  Bill #{b.id}
                </p>

                <p className="text-sm text-gray-600">
                  Amount:{" "}
                  <span className="font-semibold text-gray-900">
                    ₹{b.amount}
                  </span>
                </p>

                <p className="text-sm text-gray-500">
                  {b.description}
                </p>

                <span
                  className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-medium ${
                    b.status === "PAID"
                      ? "bg-green-100 text-green-700"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {b.status}
                </span>
              </div>

              {role === "PATIENT" && b.status === "PENDING" && (
                <button
                  onClick={() => payBill(b.id)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-xl shadow transition transform hover:scale-105"
                >
                  Pay Now
                </button>
              )}

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}