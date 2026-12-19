import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUserMd,
  FaUsers,
  FaCalendarAlt,
  FaUserCircle,
  FaFileMedical,
  FaSignOutAlt,
  FaBuilding,FaChartBar,
  FaFlask,FaMoneyBill,
  FaShieldAlt,FaStar,FaSearch, 
  FaPhoneAlt,FaFilePdf,
  FaVideo,FaPills,
  FaHospitalUser,FaAmbulance,
  FaBrain     
} from "react-icons/fa";

export default function Sidebar({ role }) {

  const location = useLocation();
  const navigate = useNavigate();

  const menus = {
    ADMIN: [
      { name: "Dashboard", path: "/admin/dashboard", icon: <FaTachometerAlt /> },
     { name: "Doctors", path: "/doctor/doctors", icon: <FaUserMd /> },
      
      { name: "Appointments", path: "/admin/appointments", icon: <FaCalendarAlt /> },

      { name: "Departments", path: "/admin/departments", icon: <FaBuilding /> },
      { name: "Assign Doctor", path: "/admin/assign-doctor", icon: <FaUserMd /> },
      { name: "Department Stats", path: "/admin/department-stats", icon: <FaChartBar /> },
       { name: "Consultation", path: "/consultation", icon: <FaUserMd /> },
       { name: "Medical Records", path: "/medical-records", icon: <FaFileMedical /> },
       { name: "Prescriptions", path: "/prescriptions", icon: <FaFileMedical /> },
       { name: "Lab Tests", path: "/lab-tests", icon: <FaFlask /> },
       { name: "Billing", path: "/billing", icon: <FaMoneyBill /> },
       { name: "Insurance", path: "/insurance", icon: <FaShieldAlt /> },
       {
  name: "Reviews",
  path: "/reviews",
  icon: <FaStar />
},
{
  name: "Doctor Schedules",
  path: "/doctor-schedules",
  icon: <FaCalendarAlt />
},
{
  name: "Reports",
  path: "/reports",
  icon: <FaFilePdf />
},
{
  name: "Audit Logs",
  path: "/audit-logs",
  icon: <FaShieldAlt />
},
{
  name: "Telemedicine",
  path: "/telemedicine",
  icon: <FaVideo />
},
{ name: "Health Tracker", path: "/health-tracker", icon: <FaChartBar /> },
{
  name: "Medicine Reminder",
  path: "/medicine-reminder",
  icon: <FaPills />
},
{
  name: "Bed Management",
  path: "/beds",
  icon: <FaBuilding />
},
{
  name: "Patient Admission",
  path: "/patient-admission",
  icon: <FaHospitalUser />
},
{
  name: "Emergency Services",
  path: "/emergency",
  icon: <FaAmbulance />
},
{
  name: "AI Health Assistant",
  path: "/ai-health",
  icon: <FaBrain />
},
{
  name: "Feedback",
  path: "/feedback",
  icon: <FaStar />
}
   
    ],

    DOCTOR: [
      { name: "Dashboard", path: "/doctor/dashboard", icon: <FaTachometerAlt /> },
      { name: "My Profile", path: "/doctor/profile/1", icon: <FaUserCircle /> },
   
      { name: "Consultation", path: "/consultation", icon: <FaUserMd /> },
       { name: "Medical Records", path: "/medical-records", icon: <FaFileMedical /> },
       { name: "Prescriptions", path: "/prescriptions", icon: <FaFileMedical /> },
       { name: "Lab Tests", path: "/lab-tests", icon: <FaFlask /> },
       { name: "Billing", path: "/billing", icon: <FaMoneyBill /> },
       { name: "Insurance", path: "/insurance", icon: <FaShieldAlt /> },
       {
  name: "Reviews",
  path: "/reviews",
  icon: <FaStar />
},
{
  name: "Emergency Contacts",
  path: "/emergency-contacts",
  icon: <FaPhoneAlt />
},
{
  name: "Doctor Schedules",
  path: "/doctor-schedules",
  icon: <FaCalendarAlt />
},
{
  name: "Reports",
  path: "/reports",
  icon: <FaFilePdf />
},
{
  name: "Telemedicine",
  path: "/telemedicine",
  icon: <FaVideo />
},
{ name: "Health Tracker", path: "/health-tracker", icon: <FaChartBar /> },
{
  name: "Medicine Reminder",
  path: "/medicine-reminder",
  icon: <FaPills />
},
{
  name: "Bed Management",
  path: "/beds",
  icon: <FaBuilding />
},
{
  name: "Patient Admission",
  path: "/patient-admission",
  icon: <FaHospitalUser />
},
{
  name: "Emergency Services",
  path: "/emergency",
  icon: <FaAmbulance />
},
{
  name: "AI Health Assistant",
  path: "/ai-health",
  icon: <FaBrain />
},
{
  name: "Feedback",
  path: "/feedback",
  icon: <FaStar />
}
   
    ],

    PATIENT: [
      { name: "Dashboard", path: "/patient/dashboard", icon: <FaTachometerAlt /> },
      { name: "My Profile", path: "/patient/profile", icon: <FaUserCircle /> },
    
      { name: "Appointments", path: "/patient/appointments", icon: <FaCalendarAlt /> },
      { name: "Consultation", path: "/consultation", icon: <FaUserMd /> },
      { name: "Medical Records", path: "/medical-records", icon: <FaFileMedical /> },
      { name: "Prescriptions", path: "/prescriptions", icon: <FaFileMedical /> },
      { name: "Billing", path: "/billing", icon: <FaMoneyBill /> },
      { name: "Insurance", path: "/insurance", icon: <FaShieldAlt /> },
      {
  name: "Reviews",
  path: "/reviews",
  icon: <FaStar />
},
{ name: "Find Doctors", path: "/doctors/search", icon: <FaSearch /> },
{
  name: "Emergency Contacts",
  path: "/emergency-contacts",
  icon: <FaPhoneAlt />
},
{
  name: "Reports",
  path: "/reports",
  icon: <FaFilePdf />
},
{
  name: "Telemedicine",
  path: "/telemedicine",
  icon: <FaVideo />
},
{
  name: "Medicine Reminder",
  path: "/medicine-reminder",
  icon: <FaPills />
},
{
  name: "Bed Management",
  path: "/beds",
  icon: <FaBuilding />
},
{
  name: "Emergency Services",
  path: "/emergency",
  icon: <FaAmbulance />
},
{
  name: "AI Health Assistant",
  path: "/ai-health",
  icon: <FaBrain />
},
{
  name: "Feedback",
  path: "/feedback",
  icon: <FaStar />
}
 
    ]
  };

  const menuItems = menus[role] || [];

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-64 bg-white border-r h-screen flex flex-col shadow-sm">

      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-cyan-600">
          MediCare Plus
        </h1>
        <p className="text-xs text-gray-400 uppercase mt-1">
          {role} Panel
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-2">

        {menuItems.map((item, i) => {

          const active = location.pathname === item.path;

          return (
            <Link
              key={i}
              to={item.path}
              className={`flex items-center gap-3 p-3 rounded-xl transition
              ${active ? "bg-cyan-50 text-cyan-700 font-semibold border-l-4 border-cyan-500" : "text-gray-700 hover:bg-gray-100"}`}
            >
              {item.icon}
              {item.name}
            </Link>
          );
        })}

      </div>

      <div className="p-4 border-t flex-shrink-0">
        <button
          onClick={logout}
          className="w-full flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </div>
  );
}