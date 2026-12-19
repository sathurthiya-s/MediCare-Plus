import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/api";

export default function DoctorProfile() {

  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    // safety check
    if (!id) {
      console.log("❌ Doctor ID missing in route");
      return;
    }

    fetchDoctor();
  }, [id]);

  const fetchDoctor = async () => {
    try {
      setLoading(true);

      const res = await API.get(`/doctors/${id}`);

      setDoctor(res.data);

    } catch (err) {
      console.log("API ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-gray-500">
        Loading doctor profile...
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="p-6 text-red-500">
        Doctor not found
      </div>
    );
  }

  return (
    <div className="p-6">

      <div className="bg-white p-8 rounded-2xl shadow-lg max-w-2xl">

        <h1 className="text-3xl font-bold text-gray-800">
          {doctor.full_name}
        </h1>

        <p className="text-gray-500 mt-1">
          {doctor.specialization}
        </p>

        <div className="mt-6 space-y-2 text-gray-700">

          <p>
            <span className="font-semibold">Qualification:</span>{" "}
            {doctor.qualification}
          </p>

          <p>
            <span className="font-semibold">Experience:</span>{" "}
            {doctor.experience} years
          </p>

          <p>
            <span className="font-semibold">Consultation Fee:</span>{" "}
            ₹{doctor.consultation_fee}
          </p>

          <p>
            <span className="font-semibold">Status:</span>{" "}
            {doctor.availability_status}
          </p>

        </div>

      </div>

    </div>
  );
}