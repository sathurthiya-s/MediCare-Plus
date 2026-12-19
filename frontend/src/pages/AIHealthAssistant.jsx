import { useState } from "react";
import API from "../api/api";
import {
  FaBrain,
  FaStethoscope,
  FaUserMd,
  FaExclamationTriangle,
  FaNotesMedical,
  FaHeartbeat
} from "react-icons/fa";

export default function AIHealthAssistant() {

  const [symptoms, setSymptoms] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // ---------------- ANALYZE ----------------
  const checkSymptoms = async () => {
    if (!symptoms.trim()) {
      alert("Please enter symptoms");
      return;
    }

    setLoading(true);

    try {
      const payload = {
        symptoms: symptoms.trim(),
        age: age ? Number(age) : null,
        gender: gender || null
      };

      const res = await API.post("/ai-health/symptoms", payload);
      setResult(res.data);

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  // ---------------- SEVERITY STYLE ----------------
  const getSeverityStyle = (severity) => {
    switch (severity) {
      case "CRITICAL":
        return "bg-red-600 text-white animate-pulse";
      case "HIGH":
        return "bg-orange-500 text-white";
      case "MEDIUM":
        return "bg-yellow-500 text-white";
      default:
        return "bg-green-500 text-white";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-6">

      {/* HEADER */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6 rounded-2xl shadow-lg flex items-center gap-3 mb-6">
        <FaBrain className="text-3xl" />
        <div>
          <h1 className="text-2xl font-bold">AI Health Assistant</h1>
          <p className="text-sm opacity-90">
            Smart symptom analysis & medical guidance system
          </p>
        </div>
      </div>

      {/* INPUT CARD */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-6">
        <h2 className="font-bold text-lg mb-4 flex items-center gap-2 text-blue-600">
          <FaStethoscope /> Enter Symptoms
        </h2>

        <textarea
          placeholder="e.g. chest pain, fever, headache"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
          className="w-full border p-3 rounded-xl focus:ring-2 focus:ring-blue-400"
          rows={3}
        />

        {/* QUICK SYMPTOM SUGGESTIONS */}
        <div className="flex flex-wrap gap-2 mt-3">
          {["fever", "cough", "chest pain", "headache", "fatigue"].map((s, i) => (
            <button
              key={i}
              onClick={() => setSymptoms(prev => prev + (prev ? ", " : "") + s)}
              className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-full hover:bg-blue-100"
            >
              + {s}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-3 mt-4">
          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className="border p-3 rounded-xl"
          />

          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="border p-3 rounded-xl"
          >
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        <button
          onClick={checkSymptoms}
          disabled={loading}
          className="mt-4 w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition font-semibold"
        >
          {loading ? "Analyzing Symptoms..." : "Analyze Symptoms"}
        </button>
      </div>

      {/* RESULT */}
      {result && (
        <div className="grid md:grid-cols-2 gap-5">

          {/* CONDITIONS */}
          <div className="bg-white p-5 rounded-2xl shadow hover:shadow-xl transition">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-blue-600">
              <FaBrain /> Possible Conditions
            </h3>

            <ul className="space-y-2">
              {result.possible_conditions?.map((c, i) => (
                <li key={i} className="bg-blue-50 p-2 rounded-lg text-sm">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          {/* DOCTOR */}
          <div className="bg-white p-5 rounded-2xl shadow">
            <h3 className="font-bold mb-3 flex items-center gap-2 text-green-600">
              <FaUserMd /> Recommended Doctor
            </h3>

            <p className="text-lg font-semibold">
              {result.recommended_doctor || result.recommended_specialist}
            </p>
          </div>

          {/* ADVICE */}
          <div className="bg-white p-5 rounded-2xl shadow md:col-span-2">
            <h3 className="font-bold mb-2 flex items-center gap-2 text-purple-600">
              <FaNotesMedical /> Medical Advice
            </h3>

            <p className="text-gray-700 leading-relaxed">
              {result.advice}
            </p>
          </div>

          {/* SEVERITY DASHBOARD */}
          <div className="bg-white p-5 rounded-2xl shadow md:col-span-2 text-center">

            <h3 className="font-bold mb-4 flex items-center justify-center gap-2">
              <FaExclamationTriangle /> Severity Level
            </h3>

            <div className="flex justify-center">
              <span
                className={`px-8 py-3 rounded-full text-lg font-bold ${getSeverityStyle(
                  result.severity
                )}`}
              >
                {result.severity}
              </span>
            </div>

            {/* CRITICAL ALERT */}
            {result.severity === "CRITICAL" && (
              <div className="mt-5 bg-red-100 border-l-4 border-red-600 p-4 rounded-lg text-left">
                <p className="font-bold text-red-700">🚨 Emergency Alert</p>
                <p className="text-sm text-red-600">
                  This condition may require immediate medical attention. Please visit hospital or call emergency services.
                </p>
              </div>
            )}

            {/* HIGH ALERT */}
            {result.severity === "HIGH" && (
              <div className="mt-5 bg-orange-100 border-l-4 border-orange-500 p-4 rounded-lg text-left">
                <p className="font-bold text-orange-700">⚠️ High Risk Warning</p>
                <p className="text-sm text-orange-600">
                  Monitor symptoms closely and consult doctor soon.
                </p>
              </div>
            )}

          </div>

        </div>
      )}
    </div>
  );
}