import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import AppLayout from "./components/AppLayout";

import AdminDashboard from "./pages/AdminDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import PatientProfile from "./pages/PatientProfile";

import ProtectedRoute from "./routes/ProtectedRoute";
import DoctorList from "./pages/DoctorList";
import DoctorProfile from "./pages/DoctorProfile";
import Department from "./pages/Department";
import AssignDoctor from "./pages/AssignDoctor";
import DepartmentStats from "./pages/DepartmentStats";
import Appointments from "./pages/Appointments";
import Consultation from "./pages/Consultation";
import MedicalRecords from "./pages/MedicalRecords";
import Prescriptions from "./pages/Prescriptions";
import LabTests from "./pages/LabTests";
import Billing from "./pages/Billing";
import Insurance from "./pages/Insurance";
import Reviews from "./pages/Reviews";
import DoctorSearch from "./pages/DoctorSearch";
import EmergencyContacts from "./pages/EmergencyContacts";
import DoctorSchedule from "./pages/DoctorSchedule";
import Reports from "./pages/Reports";
import AuditLogs from "./pages/AuditLogs";
import Telemedicine from "./pages/Telemedicine";
import HealthTracker from "./pages/HealthTracker";
import MedicineReminder from "./pages/MedicineReminder";
import BedManagement from "./pages/BedManagement";
import PatientAdmission from "./pages/PatientAdmission";
import EmergencyRequests from "./pages/EmergencyRequests";
import AIHealthAssistant from "./pages/AIHealthAssistant";
import Feedback from "./pages/Feedback";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* APP LAYOUT */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >

          {/* ADMIN */}
          <Route path="/admin/dashboard" element={<AdminDashboard />} />

          {/* DOCTOR */}
          <Route path="/doctor/dashboard" element={<DoctorDashboard />} />

          {/* PATIENT */}
          <Route path="/patient/dashboard" element={<PatientDashboard />} />
          <Route path="/patient/profile" element={<PatientProfile />} />
          {/* DOCTOR */}
<Route path="/doctor/dashboard" element={<DoctorDashboard />} />

<Route path="/doctor/doctors" element={<DoctorList />} />

<Route path="/doctor/profile/:id" element={<DoctorProfile />} />
<Route path="/admin/departments" element={<Department />} />
<Route path="/admin/assign-doctor" element={<AssignDoctor />} />
<Route path="/admin/department-stats" element={<DepartmentStats />} />
<Route path="/appointments" element={<Appointments />} />
<Route path="/patient/appointments" element={<Appointments />} />
<Route path="/admin/appointments" element={<Appointments />} />
<Route path="/consultation" element={<Consultation />} />
<Route path="/medical-records" element={<MedicalRecords />} />
<Route path="/prescriptions" element={<Prescriptions />} />
<Route path="/lab-tests" element={<LabTests />} />
<Route path="/billing" element={<Billing />} />
<Route path="/insurance" element={<Insurance />} />
<Route path="/reviews" element={<Reviews />} />
<Route path="/doctors/search" element={<DoctorSearch/>} />
<Route path="/emergency-contacts" element={<EmergencyContacts />} />
<Route path="/doctor-schedules" element={<DoctorSchedule />}/>
<Route
  path="/reports"
  element={<Reports />}
/>
<Route
  path="/audit-logs"
  element={<AuditLogs />}
/>
<Route
  path="/telemedicine"
  element={<Telemedicine />}
/>
<Route path="/health-tracker" element={<HealthTracker />} />

  <Route path= "/medicine-reminder" element={<MedicineReminder />}/>
  <Route path="/beds" element={<BedManagement />} />
  <Route path="/patient-admission" element={<PatientAdmission />} />
  <Route
  path="/emergency"
  element={<EmergencyRequests />}
/>
<Route path="/ai-health" element={<AIHealthAssistant />} />
<Route path="/feedback" element={<Feedback />} />




        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;