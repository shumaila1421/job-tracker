import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import DashHeader from "../components/dashboard/DashHeader";

export default function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-[#F3F7F2] text-[#353833]">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <DashHeader />
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
