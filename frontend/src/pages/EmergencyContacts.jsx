import { useEffect, useState } from "react";
import API from "../api/api";
import {
  FaPhoneAlt,
  FaUserPlus,
  FaPlus,
  FaTrash,
  FaPhone,
  FaAmbulance
} from "react-icons/fa";

export default function EmergencyContacts() {

  const [contacts, setContacts] = useState([]);

  const [form, setForm] = useState({
    user_id: 1,
    name: "",
    relationship: "",
    phone: "",
    alternate_phone: "",
    priority: 1
  });

  const fetchContacts = async () => {
    try {
      const res = await API.get(`/emergency/${form.user_id}`);
      setContacts(res.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addContact = async () => {
    try {
      await API.post("/emergency/", form);

      setForm({
        ...form,
        name: "",
        relationship: "",
        phone: "",
        alternate_phone: ""
      });

      fetchContacts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="space-y-8">

      {/* HERO SECTION */}
      <div className="bg-gradient-to-r from-red-600 via-pink-600 to-rose-600 text-white p-8 rounded-3xl shadow-2xl relative overflow-hidden">

        <FaAmbulance className="absolute right-0 top-0 text-white opacity-10 text-[200px]" />

        <div className="relative z-10 flex items-center gap-3">
          <FaPhoneAlt className="text-3xl" />
          <h1 className="text-3xl font-bold">
            Emergency Contacts
          </h1>
        </div>

        <p className="text-red-100 mt-2 relative z-10">
          Instant access emergency contact management system
        </p>
      </div>

      {/* FORM SECTION */}
      <div className="bg-white p-6 rounded-3xl shadow-xl grid md:grid-cols-5 gap-4">

        <input
          name="name"
          placeholder="Contact Name"
          value={form.name}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-red-400"
        />

        <input
          name="relationship"
          placeholder="Relationship"
          value={form.relationship}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-red-400"
        />

        <input
          name="phone"
          placeholder="Phone Number"
          value={form.phone}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-red-400"
        />

        <input
          name="alternate_phone"
          placeholder="Alternate Phone"
          value={form.alternate_phone}
          onChange={handleChange}
          className="border p-3 rounded-xl focus:ring-2 focus:ring-red-400"
        />

        <button
          onClick={addContact}
          className="bg-red-600 hover:bg-red-700 text-white rounded-xl flex items-center justify-center gap-2 transition"
        >
          <FaPlus /> Add
        </button>

      </div>

      {/* CONTACT LIST */}
      <div className="grid md:grid-cols-3 gap-6">

        {contacts.length === 0 ? (
          <div className="col-span-full text-center text-gray-500">
            No emergency contacts found
          </div>
        ) : (
          contacts.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-3xl shadow-lg border p-6 hover:shadow-2xl transition relative overflow-hidden"
            >

              {/* Priority Badge */}
              <span className="absolute top-4 right-4 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs">
                Priority {c.priority}
              </span>

              <h2 className="text-xl font-bold">{c.name}</h2>
              <p className="text-gray-500">{c.relationship}</p>

              <div className="mt-4 space-y-2 text-sm">

                <p className="flex items-center gap-2">
                  <FaPhone className="text-green-600" />
                  {c.phone}
                </p>

                <p className="text-gray-500">
                  Alt: {c.alternate_phone || "N/A"}
                </p>

              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-5 flex gap-2">

                <a
                  href={`tel:${c.phone}`}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl flex items-center gap-2"
                >
                  <FaPhoneAlt /> Call
                </a>

              </div>

            </div>
          ))
        )}

      </div>
    </div>
  );
}