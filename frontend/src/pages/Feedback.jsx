import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaStar,
  FaChartBar,
  FaCommentDots,
  FaUser,
  FaPaperPlane
} from "react-icons/fa";

export default function Feedback() {

  const [form, setForm] = useState({
    patient_id: "",
    doctor_id: "",
    rating: 5,
    category: "service",
    comment: ""
  });

  const [feedbacks, setFeedbacks] = useState([]);
  const [analytics, setAnalytics] = useState(null);

  // ---------------- FETCH ----------------
  const fetchData = async () => {
    const res1 = await API.get("/feedback/");
    setFeedbacks(res1.data);

    const res2 = await API.get("/feedback/analytics/summary");
    setAnalytics(res2.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ---------------- SUBMIT ----------------
  const submitFeedback = async (e) => {
    e.preventDefault();

    try {
      await API.post("/feedback/", {
        ...form,
        patient_id: Number(form.patient_id),
        doctor_id: form.doctor_id ? Number(form.doctor_id) : null,
        rating: Number(form.rating)
      });

      alert("Feedback submitted");

      setForm({
        patient_id: "",
        doctor_id: "",
        rating: 5,
        category: "service",
        comment: ""
      });

      fetchData();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-white p-6">

      {/* HEADER */}
      <div className="bg-purple-600 text-white p-6 rounded-2xl mb-6 shadow">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <FaStar /> Patient Feedback & Satisfaction
        </h1>
      </div>

      {/* ANALYTICS */}
      {analytics && (
        <div className="grid md:grid-cols-3 gap-4 mb-6">

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaChartBar className="text-purple-600 text-2xl" />
            <p className="text-sm text-gray-500">Total Feedback</p>
            <h2 className="text-2xl font-bold">{analytics.total_feedback}</h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaStar className="text-yellow-500 text-2xl" />
            <p className="text-sm text-gray-500">Average Rating</p>
            <h2 className="text-2xl font-bold">{analytics.average_rating}</h2>
          </div>

          <div className="bg-white p-5 rounded-2xl shadow">
            <FaCommentDots className="text-blue-500 text-2xl" />
            <p className="text-sm text-gray-500">5 Star Reviews</p>
            <h2 className="text-2xl font-bold">
              {analytics.rating_distribution["5"]}
            </h2>
          </div>

        </div>
      )}

      {/* FORM */}
      <form onSubmit={submitFeedback} className="bg-white p-6 rounded-2xl shadow mb-6 grid md:grid-cols-2 gap-4">

        <input
          placeholder="Patient ID"
          value={form.patient_id}
          onChange={(e) => setForm({ ...form, patient_id: e.target.value })}
          className="border p-3 rounded-xl"
        />

        <input
          placeholder="Doctor ID (optional)"
          value={form.doctor_id}
          onChange={(e) => setForm({ ...form, doctor_id: e.target.value })}
          className="border p-3 rounded-xl"
        />

        <select
          value={form.rating}
          onChange={(e) => setForm({ ...form, rating: e.target.value })}
          className="border p-3 rounded-xl"
        >
          {[5,4,3,2,1].map(n => (
            <option key={n} value={n}>{n} ⭐</option>
          ))}
        </select>

        <select
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="border p-3 rounded-xl"
        >
          <option value="service">Service</option>
          <option value="doctor">Doctor</option>
          <option value="hospital">Hospital</option>
        </select>

        <textarea
          placeholder="Write feedback..."
          value={form.comment}
          onChange={(e) => setForm({ ...form, comment: e.target.value })}
          className="border p-3 rounded-xl md:col-span-2"
        />

        <button className="bg-purple-600 text-white p-3 rounded-xl md:col-span-2 flex items-center justify-center gap-2">
          <FaPaperPlane /> Submit Feedback
        </button>

      </form>

      {/* LIST */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="font-bold mb-4">Recent Feedback</h2>

        {feedbacks.map(f => (
          <div key={f.id} className="border-b py-3">

            <div className="flex justify-between">
              <p className="font-semibold">
                Patient #{f.patient_id}
              </p>

              <span className="text-yellow-500">
                {"⭐".repeat(f.rating)}
              </span>
            </div>

            <p className="text-gray-600 text-sm">{f.comment}</p>
          </div>
        ))}
      </div>

    </div>
  );
}