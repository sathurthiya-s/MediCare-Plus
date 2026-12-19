import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaHospitalUser,
  FaSignInAlt,
  FaSignOutAlt,
  FaBed,
  FaUserInjured,
  FaFileMedical,
  FaClipboardCheck
} from "react-icons/fa";

export default function PatientAdmission() {

  const [patients, setPatients] = useState([]);
  const [admissions, setAdmissions] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    patient_id: "",
    ward_id: "",
    bed_id: "",
    diagnosis: ""
  });

  useEffect(() => {
    fetchPatients();
    fetchAdmissions();
    fetchDischargeReports();
  }, []);

  const fetchPatients = async () => {
    try {
      const res = await API.get("/patients/list");
      setPatients(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const fetchAdmissions = async () => {
    try {
      setLoading(true);

      const res = await API.get("/admissions");

      setAdmissions(res.data);

    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDischargeReports = async () => {
    try {

      const res = await API.get(
        "/admissions/discharge-reports"
      );

      setReports(res.data);

    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const admitPatient = async () => {

    try {

      if (
        !form.patient_id ||
        !form.ward_id ||
        !form.bed_id ||
        !form.diagnosis
      ) {
        alert("Fill all fields");
        return;
      }

      await API.post("/admissions", {
        patient_id: Number(form.patient_id),
        ward_id: Number(form.ward_id),
        bed_id: Number(form.bed_id),
        diagnosis: form.diagnosis
      });

      alert("Patient Admitted Successfully");

      setForm({
        patient_id: "",
        ward_id: "",
        bed_id: "",
        diagnosis: ""
      });

      fetchAdmissions();

    } catch (err) {

      console.log(err);

      alert(
        err.response?.data?.detail ||
        "Admission Failed"
      );
    }
  };

  const dischargePatient = async (id) => {

    try {

      await API.put(
        `/admissions/${id}/discharge`
      );

      alert("Patient Discharged");

      fetchAdmissions();
      fetchDischargeReports();

    } catch (err) {
      console.log(err);
    }
  };

  const getStatusColor = (status) => {

    if (status === "ADMITTED")
      return "bg-green-100 text-green-700";

    if (status === "DISCHARGED")
      return "bg-red-100 text-red-700";

    return "bg-gray-100 text-gray-700";
  };

  const activePatients = admissions.filter(
    (a) => a.status === "ADMITTED"
  ).length;

  const dischargedPatients = admissions.filter(
    (a) => a.status === "DISCHARGED"
  ).length;

return (
  <div className="min-h-screen bg-slate-100 p-6">

    <div className="mb-6">
      <h1 className="text-3xl font-bold text-slate-800">
        Patient Admission & Discharge
      </h1>

      <p className="text-slate-500">
        Manage patient admissions and discharge reports
      </p>
    </div>

    {/* Statistics */}
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">

      <div className="bg-white rounded-2xl shadow p-5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-slate-500">Total Admissions</p>
            <h2 className="text-3xl font-bold">
              {admissions.length}
            </h2>
          </div>

          <FaHospitalUser className="text-4xl text-cyan-600" />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-slate-500">Active Patients</p>
            <h2 className="text-3xl font-bold text-green-600">
              {activePatients}
            </h2>
          </div>

          <FaBed className="text-4xl text-green-600" />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow p-5">
        <div className="flex justify-between items-center">
          <div>
            <p className="text-slate-500">Discharged</p>
            <h2 className="text-3xl font-bold text-red-600">
              {dischargedPatients}
            </h2>
          </div>

          <FaSignOutAlt className="text-4xl text-red-600" />
        </div>
      </div>

    </div>

    {/* Admission Form */}
    <div className="bg-white rounded-2xl shadow p-6 mb-6">

      <h2 className="text-xl font-semibold mb-4">
        Admit Patient
      </h2>

      <div className="grid md:grid-cols-4 gap-4">

        <select
          name="patient_id"
          value={form.patient_id}
          onChange={handleChange}
          className="border p-3 rounded-xl"
        >
          <option value="">Select Patient</option>

          {patients.map((p) => (
            <option key={p.id} value={p.id}>
              {p.full_name}
            </option>
          ))}
        </select>

        <input
          type="number"
          name="ward_id"
          value={form.ward_id}
          onChange={handleChange}
          placeholder="Ward ID"
          className="border p-3 rounded-xl"
        />

        <input
          type="number"
          name="bed_id"
          value={form.bed_id}
          onChange={handleChange}
          placeholder="Bed ID"
          className="border p-3 rounded-xl"
        />

        <input
          name="diagnosis"
          value={form.diagnosis}
          onChange={handleChange}
          placeholder="Diagnosis"
          className="border p-3 rounded-xl"
        />

      </div>

      <button
        onClick={admitPatient}
        className="mt-5 bg-cyan-600 text-white px-5 py-3 rounded-xl"
      >
        Admit Patient
      </button>

    </div>

    {/* Admission History */}
    <div className="bg-white rounded-2xl shadow p-6 mb-6">

      <h2 className="text-xl font-semibold mb-4">
        Admission History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-slate-100">
              <th className="p-3 text-left">Patient</th>
              <th className="p-3 text-left">Ward</th>
              <th className="p-3 text-left">Diagnosis</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>

          </thead>

          <tbody>

            {admissions.map((item) => {

              const patient = patients.find(
                (p) => p.id === item.patient_id
              );

              return (
                <tr key={item.id} className="border-b">

                  <td className="p-3">
                    {patient?.full_name}
                  </td>

                  <td className="p-3">
                    {item.ward_id}
                  </td>

                  <td className="p-3">
                    {item.diagnosis}
                  </td>

                  <td className="p-3">
                    {item.admission_date
                      ? new Date(
                          item.admission_date
                        ).toLocaleString()
                      : "-"}
                  </td>

                  <td className="p-3">
                    {item.status}
                  </td>

                  <td className="p-3">

                    {item.status === "ADMITTED" && (
                      <button
                        onClick={() =>
                          dischargePatient(item.id)
                        }
                        className="bg-red-500 text-white px-4 py-2 rounded-lg"
                      >
                        Discharge
                      </button>
                    )}

                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

    </div>

    {/* Discharge Reports */}
    <div className="bg-white rounded-2xl shadow p-6">

      <h2 className="text-xl font-semibold mb-4">
        Discharge Reports
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="bg-red-50">
              <th className="p-3 text-left">Patient</th>
              <th className="p-3 text-left">Ward</th>
              <th className="p-3 text-left">Diagnosis</th>
              <th className="p-3 text-left">Discharge Date</th>
            </tr>

          </thead>

          <tbody>

            {reports.map((item) => {

              const patient = patients.find(
                (p) => p.id === item.patient_id
              );

              return (
                <tr key={item.id} className="border-b">

                  <td className="p-3">
                    {patient?.full_name}
                  </td>

                  <td className="p-3">
                    {item.ward_id}
                  </td>

                  <td className="p-3">
                    {item.diagnosis}
                  </td>

                  <td className="p-3">
                    {item.discharge_date
                      ? new Date(
                          item.discharge_date
                        ).toLocaleString()
                      : "-"}
                  </td>

                </tr>
              );
            })}

          </tbody>

        </table>

      </div>

    </div>

  </div>
);
}