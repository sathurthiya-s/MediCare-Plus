import { useEffect, useState } from "react";
import API from "../api/api";

export default function LabTests() {
  const [tests, setTests] = useState([]);
  const [form, setForm] = useState({
    patient_id: "",
    test_name: ""
  });

  const role = localStorage.getItem("role");

  useEffect(() => {
    fetchTests();
  }, []);

  const fetchTests = async () => {
    const res = await API.get("/labs");
    setTests(res.data);
  };

  // REQUEST TEST (DOCTOR ONLY)
  const requestTest = async () => {
    if (!form.patient_id || !form.test_name) return;

    await API.post("/labs", {
      patient_id: Number(form.patient_id),
      test_name: form.test_name
    });

    setForm({ patient_id: "", test_name: "" });
    fetchTests();
  };

  // UPLOAD RESULT (ADMIN / DOCTOR)
  const uploadResult = async (id, file) => {
    const formData = new FormData();
    formData.append("file", file);

    await API.post(`/labs/${id}/upload`, formData);
    fetchTests();
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold">Laboratory Management</h2>
        <p className="text-sm opacity-90">
          Request tests, upload results & manage diagnostics
        </p>
      </div>

      {/* REQUEST TEST - ONLY DOCTOR / ADMIN */}
      {(role === "DOCTOR" || role === "ADMIN") && (
        <div className="bg-white p-6 rounded-2xl shadow-lg border">

          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            Request New Lab Test
          </h3>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              placeholder="Patient ID"
              className="border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              value={form.patient_id}
              onChange={(e) =>
                setForm({ ...form, patient_id: e.target.value })
              }
            />

            <input
              placeholder="Test Name (CBC, X-Ray, Sugar Test)"
              className="border p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
              value={form.test_name}
              onChange={(e) =>
                setForm({ ...form, test_name: e.target.value })
              }
            />

          </div>

          <button
            onClick={requestTest}
            className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl shadow"
          >
            Request Test
          </button>

        </div>
      )}

      {/* TEST HISTORY */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">

        <h3 className="text-lg font-semibold text-gray-700 mb-5">
          Lab Test History
        </h3>

        {tests.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No lab tests found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {tests.map((t) => (
              <div
                key={t.id}
                className="border rounded-2xl p-5 bg-gray-50 hover:shadow-lg transition"
              >

                {/* TOP */}
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-gray-800">
                    {t.test_name}
                  </h4>

                  <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                    t.status === "COMPLETED"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}>
                    {t.status}
                  </span>
                </div>

                {/* INFO */}
                <p className="text-sm mt-2 text-gray-600">
                  Patient ID: <b>{t.patient_id}</b>
                </p>

                {/* RESULT SECTION */}
                <div className="mt-4">

                  {/* IF RESULT EXISTS */}
                  {t.result_file ? (
                    <a
  href={`http://127.0.0.1:8000/files/${t.result_file}`}
  target="_blank"
  rel="noreferrer"
  className="text-blue-600 text-sm font-medium hover:underline"
>
  📄 Download Result
</a>
                  ) : role !== "PATIENT" ? (
                    <label className="text-sm text-gray-500 cursor-pointer">
                      📤 Upload Result:
                      <input
                        type="file"
                        className="mt-2 block"
                        onChange={(e) =>
                          uploadResult(t.id, e.target.files[0])
                        }
                      />
                    </label>
                  ) : (
                    <p className="text-sm text-gray-400">
                      Result not uploaded yet
                    </p>
                  )}

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}