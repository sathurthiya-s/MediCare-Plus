import { useEffect, useState } from "react";
import API from "../api/api";

export default function Prescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [form, setForm] = useState({
    consultation_id: "",
    medicines: "",
    instructions: ""
  });

  useEffect(() => {
    fetchPrescriptions();
  }, []);

  const fetchPrescriptions = async () => {
    const res = await API.get("/prescriptions");
    setPrescriptions(res.data);
  };

  // CREATE PRESCRIPTION
  const createPrescription = async () => {
    if (!form.consultation_id || !form.medicines || !form.instructions) return;

    await API.post("/prescriptions", {
      consultation_id: Number(form.consultation_id),
      medicines: form.medicines,
      instructions: form.instructions
    });

    setForm({
      consultation_id: "",
      medicines: "",
      instructions: ""
    });

    fetchPrescriptions();
  };

  // DOWNLOAD PDF (FIXED)
  const downloadPDF = async (id) => {
    try {
      const res = await API.get(`/prescriptions/${id}/download`, {
        responseType: "blob"
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `prescription_${id}.pdf`);

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert("Failed to download prescription PDF");
    }
  };

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 min-h-screen">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-red-600 to-pink-500 text-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold">Prescription Management</h2>
        <p className="text-sm opacity-90">
          Generate, manage and download prescriptions
        </p>
      </div>

      {/* FORM SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border">

        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Generate New Prescription
        </h3>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            placeholder="Consultation ID"
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-400 outline-none"
            value={form.consultation_id}
            onChange={(e) =>
              setForm({ ...form, consultation_id: e.target.value })
            }
          />

          <textarea
            placeholder="Medicines (e.g. Paracetamol 500mg twice daily)"
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-400 outline-none"
            rows="2"
            value={form.medicines}
            onChange={(e) =>
              setForm({ ...form, medicines: e.target.value })
            }
          />

          <textarea
            placeholder="Instructions (e.g. take rest, drink water)"
            className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-red-400 outline-none md:col-span-2"
            rows="2"
            value={form.instructions}
            onChange={(e) =>
              setForm({ ...form, instructions: e.target.value })
            }
          />

        </div>

        <button
          onClick={createPrescription}
          className="mt-4 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-xl shadow"
        >
          Generate Prescription
        </button>
      </div>

      {/* HISTORY SECTION */}
      <div className="bg-white p-6 rounded-2xl shadow-lg">

        <h3 className="text-lg font-semibold text-gray-700 mb-4">
          Prescription History
        </h3>

        {prescriptions.length === 0 ? (
          <div className="text-center text-gray-400 py-10">
            No prescriptions found
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">

            {prescriptions.map((p) => (
              <div
                key={p.id}
                className="border rounded-2xl p-5 bg-gray-50 hover:shadow-lg transition"
              >

                {/* HEADER */}
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-gray-800">
                    Prescription #{p.id}
                  </h4>

                  <span className="text-xs bg-red-100 text-red-700 px-3 py-1 rounded-full">
                    Patient #{p.patient_id}
                  </span>
                </div>

                {/* CONTENT */}
                <div className="mt-3 space-y-2 text-sm text-gray-700">

                  <p>
                    <span className="font-semibold">Medicines:</span>{" "}
                    {p.medicines}
                  </p>

                  <p>
                    <span className="font-semibold">Instructions:</span>{" "}
                    {p.instructions}
                  </p>

                </div>

                {/* ACTION */}
                <button
                  onClick={() => downloadPDF(p.id)}
                  className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl shadow"
                >
                  Download PDF
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}