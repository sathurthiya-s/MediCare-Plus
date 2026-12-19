import { useEffect, useState } from "react";
import API from "../api/api";

export default function Insurance() {
  const [insurances, setInsurances] = useState([]);
  const [form, setForm] = useState({
    patient_id: "",
    provider: "",
    policy_number: "",
    coverage_amount: ""
  });

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/insurance");
    setInsurances(res.data);
  };

  const addInsurance = async () => {
    await API.post("/insurance", {
      patient_id: Number(form.patient_id),
      provider: form.provider,
      policy_number: form.policy_number,
      coverage_amount: Number(form.coverage_amount)
    });

    setForm({
      patient_id: "",
      provider: "",
      policy_number: "",
      coverage_amount: ""
    });

    fetchData();
  };

  const verifyInsurance = async (id) => {
    await API.put(`/insurance/${id}/verify`);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100 p-6">

      {/* HEADER */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white p-10 rounded-3xl shadow-2xl mb-8">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]"></div>

        <h2 className="text-4xl font-extrabold tracking-tight">
          Insurance Management
        </h2>

        <p className="text-sm mt-2 opacity-90">
          Manage insurance policies, verification workflow & coverage tracking
        </p>
      </div>

      {/* ADD INSURANCE */}
      {(role === "ADMIN" || role === "RECEPTIONIST") && (
        <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-3xl shadow-lg mb-8">

          <h3 className="text-xl font-semibold text-gray-800 mb-5">
            Add Insurance Policy
          </h3>

          <div className="grid md:grid-cols-4 gap-5">

            <input
              placeholder="Patient ID"
              className="border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
              value={form.patient_id}
              onChange={(e) =>
                setForm({ ...form, patient_id: e.target.value })
              }
            />

            <input
              placeholder="Provider (e.g., Star Health)"
              className="border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
              value={form.provider}
              onChange={(e) =>
                setForm({ ...form, provider: e.target.value })
              }
            />

            <input
              placeholder="Policy Number"
              className="border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
              value={form.policy_number}
              onChange={(e) =>
                setForm({ ...form, policy_number: e.target.value })
              }
            />

            <input
              placeholder="Coverage Amount (₹)"
              className="border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 p-3 rounded-xl outline-none transition"
              value={form.coverage_amount}
              onChange={(e) =>
                setForm({ ...form, coverage_amount: e.target.value })
              }
            />

          </div>

          <button
            onClick={addInsurance}
            className="mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-6 py-3 rounded-xl shadow-md transition transform hover:scale-[1.02]"
          >
            + Add Insurance Policy
          </button>

        </div>
      )}

      {/* LIST SECTION */}
      <div className="bg-white/80 backdrop-blur-xl border border-gray-200 p-6 rounded-3xl shadow-lg">

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-800">
            Insurance Records
          </h3>

          <span className="text-sm text-gray-500">
            Total: {insurances.length}
          </span>
        </div>

        <div className="space-y-5">

          {insurances.map((i) => (
            <div
              key={i.id}
              className="group border border-gray-100 hover:border-blue-200 transition p-5 rounded-2xl bg-gradient-to-r from-white to-gray-50 flex justify-between items-center shadow-sm hover:shadow-md"
            >

              {/* LEFT CONTENT */}
              <div className="space-y-1">
                <p className="font-bold text-gray-800 text-lg">
                  Policy #{i.policy_number}
                </p>

                <p className="text-sm text-gray-600">
                  Provider:{" "}
                  <span className="font-medium text-gray-800">
                    {i.provider}
                  </span>
                </p>

                <p className="text-sm text-gray-600">
                  Coverage:{" "}
                  <span className="font-semibold text-gray-900">
                    ₹{i.coverage_amount}
                  </span>
                </p>

                <span
                  className={`inline-block mt-2 text-xs px-3 py-1 rounded-full font-medium ${
                    i.status === "VERIFIED"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {i.status}
                </span>
              </div>

              {/* ACTION */}
              {role === "ADMIN" && i.status === "PENDING" && (
                <button
                  onClick={() => verifyInsurance(i.id)}
                  className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow transition transform hover:scale-105"
                >
                  Verify
                </button>
              )}

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}