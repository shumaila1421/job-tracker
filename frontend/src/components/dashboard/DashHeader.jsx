import { useContext } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { UserStore } from "../../context/UserContext";
import LinkButton from "../ui/LinkButton";

const pageTitles = {
  "/dashboard": "Overview",
  "/dashboard/add-application": "Add Application",
  "/dashboard/all-application": "All Applications",
  "/dashboard/manage-application": "Manage Applications",
  "/dashboard/manage-application/edit": "Edit Application",
};

export default function DashHeader() {
  const { user } = useContext(UserStore);
  const { pathname } = useLocation();

  const name = user?.user?.name || user?.name || "User";
  const email = user?.user?.email || user?.email || "";
  const title = pageTitles[pathname] || "Dashboard";

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[#D5E5D8] bg-white px-8">
      <div className="flex items-center gap-4">
        {/* Overview par back button ki zaroorat nahi, baqi sab pages par dikhega */}
        {pathname !== "/dashboard" && (
          <LinkButton
            to="/dashboard"
            text="Back to Dashboard"
            icon={ArrowLeft}
            variant="outline"
            size="sm"
          />
        )}
        <h2 className="text-base font-semibold">{title}</h2>
      </div>

      <div className="flex items-center gap-3">
        <div className="text-right leading-tight">
          <p className="text-sm font-medium">{name}</p>
          {email && <p className="text-xs text-gray-500">{email}</p>}
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D5E5D8] bg-[#EAF1EA] text-sm font-semibold text-[#4a7c59]">
          {name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
