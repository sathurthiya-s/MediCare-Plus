import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaStar,
  FaUserMd,
  FaCommentMedical
} from "react-icons/fa";

export default function Reviews() {

  const role = localStorage.getItem("role");

  const [reviews, setReviews] = useState([]);

  const [form, setForm] = useState({
    doctor_id: "",
    rating: 5,
    review: ""
  });

  const fetchReviews = async () => {
    const res = await API.get("/reviews");
    setReviews(res.data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const submitReview = async () => {

    await API.post("/reviews", {
      doctor_id: Number(form.doctor_id),
      rating: Number(form.rating),
      review: form.review
    });

    setForm({
      doctor_id: "",
      rating: 5,
      review: ""
    });

    fetchReviews();
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* HERO */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white p-8 rounded-3xl shadow-xl mb-6">

        <h1 className="text-4xl font-bold">
          Reviews & Ratings
        </h1>

        <p className="mt-2 opacity-90">
          Share feedback and rate doctors.
        </p>

      </div>

      {/* FORM */}
      {role === "PATIENT" && (
        <div className="bg-white rounded-3xl shadow-lg p-6 mb-6">

          <h2 className="text-xl font-bold mb-4">
            Submit Review
          </h2>

          <div className="grid md:grid-cols-2 gap-4">

            <input
              type="number"
              placeholder="Doctor ID"
              value={form.doctor_id}
              onChange={(e) =>
                setForm({
                  ...form,
                  doctor_id: e.target.value
                })
              }
              className="border rounded-xl p-3"
            />

            <select
              value={form.rating}
              onChange={(e) =>
                setForm({
                  ...form,
                  rating: e.target.value
                })
              }
              className="border rounded-xl p-3"
            >
              <option value="5">⭐⭐⭐⭐⭐</option>
              <option value="4">⭐⭐⭐⭐</option>
              <option value="3">⭐⭐⭐</option>
              <option value="2">⭐⭐</option>
              <option value="1">⭐</option>
            </select>

          </div>

          <textarea
            rows="4"
            placeholder="Write your review..."
            value={form.review}
            onChange={(e) =>
              setForm({
                ...form,
                review: e.target.value
              })
            }
            className="border rounded-xl p-3 w-full mt-4"
          />

          <button
            onClick={submitReview}
            className="mt-4 bg-orange-600 hover:bg-orange-700 text-white px-6 py-3 rounded-xl"
          >
            Submit Review
          </button>

        </div>
      )}

      {/* HISTORY */}
      <div className="grid gap-4">

        {reviews.map((item) => (

          <div
            key={item.id}
            className="bg-white rounded-3xl shadow-lg p-6 border"
          >

            <div className="flex justify-between">

              <div>

                <div className="flex items-center gap-2 font-semibold">

                  <FaUserMd />

                  Doctor ID:
                  {item.doctor_id}

                </div>

                <div className="flex mt-2 text-amber-500">

                  {[...Array(item.rating)].map((_, i) => (
                    <FaStar key={i} />
                  ))}

                </div>

              </div>

              <span className="text-sm text-gray-500">
                {new Date(item.created_at).toLocaleDateString()}
              </span>

            </div>

            <div className="mt-4 flex gap-2">

              <FaCommentMedical className="text-cyan-600 mt-1" />

              <p className="text-gray-700">
                {item.review}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}