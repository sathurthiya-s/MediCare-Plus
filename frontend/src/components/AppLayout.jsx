import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AIChatbot from "./AIChatbot";

export default function AppLayout() {

  const role = localStorage.getItem("role");

  return (
    <div className="flex min-h-screen bg-gray-100">

      <Sidebar role={role} />

      <div className="flex-1 flex flex-col">
        <div className="sticky top-0 z-50 bg-white">
          <Navbar />
        </div>

        

        <div className="p-6">
          <Outlet />
        </div>

      </div>
      <AIChatbot />

    </div>
  );
}