import { useEffect, useState } from "react";
import API from "../api/api";

export default function Department() {

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    const res = await API.get("/departments");
    setDepartments(res.data);
  };

  const createDepartment = async (e) => {
    e.preventDefault();

    await API.post("/departments", {
      name,
      description
    });

    setName("");
    setDescription("");
    fetchDepartments();
  };

  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Department Management
      </h1>

      {/* CREATE FORM */}
      <form
        onSubmit={createDepartment}
        className="bg-white p-6 rounded-2xl shadow mb-8 grid gap-4 max-w-xl"
      >

        <input
          placeholder="Department Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-3 rounded-xl"
        />

        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border p-3 rounded-xl"
        />

        <button className="bg-blue-600 text-white p-3 rounded-xl">
          Create Department
        </button>

      </form>

      {/* LIST */}
      <div className="grid md:grid-cols-3 gap-6">

        {departments.map((dept) => (
          <div
            key={dept.id}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg"
          >

            <h2 className="text-xl font-bold">
              {dept.name}
            </h2>

            <p className="text-gray-500 mt-2">
              {dept.description}
            </p>

            <p className="text-sm mt-3 text-cyan-600">
              ID: {dept.id}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}