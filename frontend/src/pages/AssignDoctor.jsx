import { useEffect, useState } from "react";
import API from "../api/api";

export default function AssignDoctor() {

  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);

  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [selectedDept, setSelectedDept] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const docRes = await API.get("/doctors");
    const depRes = await API.get("/departments");

    setDoctors(docRes.data);
    setDepartments(depRes.data);
  };

  const assignDoctor = async () => {
    await API.put(`/doctors/${selectedDoctor}`, {
      department_id: selectedDept
    });

    alert("Doctor Assigned Successfully");
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Assign Doctor to Department
      </h1>

      <div className="bg-white p-6 rounded-xl shadow space-y-4">

        <select
          className="w-full p-3 border rounded"
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option>Select Doctor</option>
          {doctors.map(d => (
            <option key={d.id} value={d.id}>
              {d.full_name}
            </option>
          ))}
        </select>

        <select
          className="w-full p-3 border rounded"
          onChange={(e) => setSelectedDept(e.target.value)}
        >
          <option>Select Department</option>
          {departments.map(d => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <button
          onClick={assignDoctor}
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Assign Doctor
        </button>

      </div>
    </div>
  );
}