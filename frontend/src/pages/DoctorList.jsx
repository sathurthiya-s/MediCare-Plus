import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/api";

export default function DoctorList() {

  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await API.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="p-6 bg-slate-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Doctor Listings
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {doctors.map((doc) => (
          <div
            key={doc.id}
            className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition cursor-pointer"
            onClick={() => navigate(`/doctors/${doc.id}`)}
          >

            <h2 className="text-xl font-bold text-cyan-700">
              {doc.specialization}
            </h2>

            <p className="text-gray-600 mt-1">
              {doc.qualification}
            </p>

            <div className="mt-3 text-sm text-gray-700 space-y-1">

              <p>Experience: {doc.experience} years</p>
              <p>Fee: ₹{doc.consultation_fee}</p>

              <p>
                Status: {" "}
                <span className={doc.availability_status === "Available"
                  ? "text-green-600 font-semibold"
                  : "text-red-500 font-semibold"
                }>
                  {doc.availability_status}
                </span>
              </p>

            </div>

          </div>
        ))}

      </div>
    </div>
  );
}