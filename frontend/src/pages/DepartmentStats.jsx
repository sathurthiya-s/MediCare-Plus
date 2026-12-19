import { useEffect, useState } from "react";
import API from "../api/api";

export default function DepartmentStats() {

  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await API.get("/departments/stats");
      setDepartments(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 bg-slate-50 min-h-screen">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Department Statistics
        </h1>
        <p className="text-gray-500 mt-1">
          Overview of doctors assigned to each department
        </p>
      </div>

      {/* LOADING */}
      {loading ? (
        <div className="text-gray-500">Loading departments...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {departments.map((dep) => (
            <div
              key={dep.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-6 border border-gray-100"
            >

              {/* Department Name */}
              <h2 className="text-xl font-bold text-gray-800">
                {dep.name}
              </h2>

              {/* Divider */}
              <div className="my-3 border-t border-gray-100"></div>

              {/* Doctor Count */}
              <div className="flex items-center justify-between">

                <p className="text-gray-600">
                  Assigned Doctors
                </p>

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold
                    ${dep.doctors > 0
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-600"
                    }`}
                >
                  {dep.doctors}
                </span>

              </div>

              {/* Status */}
              <div className="mt-4">
                {dep.doctors > 0 ? (
                  <p className="text-green-600 text-sm font-medium">
                    Active Department
                  </p>
                ) : (
                  <p className="text-red-500 text-sm font-medium">
                    No doctors assigned
                  </p>
                )}
              </div>

            </div>
          ))}

        </div>
      )}
    </div>
  );
}