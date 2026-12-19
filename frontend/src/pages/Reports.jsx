import { useEffect, useState } from "react";
import API from "../api/api";

import {
  FaFilePdf,
  FaCalendarAlt,
  FaFileMedical,
  FaMoneyBillWave,
  FaDownload
} from "react-icons/fa";

export default function Reports() {

  const [appointments, setAppointments] = useState([]);
  const [medicalReports, setMedicalReports] = useState([]);
  const [billingReports, setBillingReports] = useState([]);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {

    try {

      const appt = await API.get(
        "/reports/appointments"
      );

      const medical = await API.get(
        "/reports/medical"
      );

      const billing = await API.get(
        "/reports/billing"
      );

      setAppointments(appt.data);
      setMedicalReports(medical.data);
      setBillingReports(billing.data);

    } catch (error) {
      console.log(error);
    }
  };

  const downloadPDF = () => {

    window.open(
      "http://127.0.0.1:8000/reports/download-pdf",
      "_blank"
    );
  };

  return (
    <div className="space-y-8">

      <div className="bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white p-8 rounded-3xl shadow-xl">

        <h1 className="text-3xl font-bold flex items-center gap-3">
          <FaFilePdf />
          Reports & Downloads
        </h1>

        <p className="mt-2 text-blue-100">
          Appointment, Medical and Billing Reports
        </p>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-3xl shadow-lg border">
          <FaCalendarAlt className="text-blue-600 text-4xl mb-4" />
          <h2 className="font-bold text-xl">
            Appointment Reports
          </h2>
          <p className="text-4xl font-bold mt-3">
            {appointments.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg border">
          <FaFileMedical className="text-green-600 text-4xl mb-4" />
          <h2 className="font-bold text-xl">
            Medical Reports
          </h2>
          <p className="text-4xl font-bold mt-3">
            {medicalReports.length}
          </p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-lg border">
          <FaMoneyBillWave className="text-purple-600 text-4xl mb-4" />
          <h2 className="font-bold text-xl">
            Billing Reports
          </h2>
          <p className="text-4xl font-bold mt-3">
            {billingReports.length}
          </p>
        </div>

      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h2 className="text-2xl font-bold mb-4">
          Download Reports
        </h2>

        <button
          onClick={downloadPDF}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-2xl flex items-center gap-3"
        >
          <FaDownload />
          Download PDF Report
        </button>

      </div>

    </div>
  );
}