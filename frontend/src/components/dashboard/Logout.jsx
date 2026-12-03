import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { UserStore } from "../../context/UserContext";
import toast from "react-hot-toast";

export default function Logout() {
  const { setUser } = useContext(UserStore);
  const navigate = useNavigate();

  function handleLogout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    toast.success("Logged out");
    navigate("/login");
  }

  return (
    <button
      type="button"
      onClick={handleLogout}
      className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/10 hover:text-white"
    >
      <LogOut size={18} strokeWidth={1.75} />
      Logout
    </button>
  );
}
