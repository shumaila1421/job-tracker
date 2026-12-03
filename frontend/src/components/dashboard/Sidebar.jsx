import {
  Briefcase,
  LayoutDashboard,
  ListChecks,
  PlusCircle,
  Settings2,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import Logout from "./Logout";

export default function Sidebar() {
  function linkClass({ isActive }) {
    return `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-white/15 text-white"
        : "text-white/75 hover:bg-white/10 hover:text-white"
    }`;
  }
  return (
    <aside className="sticky top-0 flex h-screen w-60 shrink-0 flex-col bg-[#4a7c59] px-4 py-5 text-white">
      <div className="mb-4 flex items-center gap-2.5 border-b border-white/15 px-2 pb-5">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-white/15">
          <Briefcase size={16} />
        </span>
        <span className="text-base font-semibold">Job Tracker</span>
      </div>

      <nav className="flex flex-col gap-1">
        <NavLink to="/dashboard" end className={linkClass}>
          <LayoutDashboard size={18} strokeWidth={1.75} />
          Overview
        </NavLink>
        <NavLink to="/dashboard/add-application" className={linkClass}>
          <PlusCircle size={18} strokeWidth={1.75} />
          Add Application
        </NavLink>
        <NavLink to="/dashboard/all-application" className={linkClass}>
          <ListChecks size={18} strokeWidth={1.75} />
          All Applications
        </NavLink>
        <NavLink to="/dashboard/manage-application" className={linkClass}>
          <Settings2 size={18} strokeWidth={1.75} />
          Manage Applications
        </NavLink>
      </nav>
      <div className="mt-auto border-t border-white/15 pt-4">
        <Logout />
      </div>
    </aside>
  );
}
