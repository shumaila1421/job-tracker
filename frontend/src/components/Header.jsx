import { useContext } from "react";
import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";
import { UserStore } from "../context/UserContext";

export default function Header() {
  const { user } = useContext(UserStore);
  const name = user?.user?.name || user?.name;

  return (
    <header className="sticky top-0 z-20 border-b border-[#D5E5D8] bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3.5">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-[#4a7c59] text-white">
            <Briefcase size={16} />
          </span>
          <span className="text-base font-semibold">
            Job Application Tracker
          </span>
        </Link>

        <nav className="flex items-center gap-6 text-sm">
          <a href="#features" className="text-gray-600 hover:text-[#4a7c59]">
            Features
          </a>
          <a href="#steps" className="text-gray-600 hover:text-[#4a7c59]">
            Steps
          </a>

          {user ? (
            <>
              <span className="font-medium capitalize">{name}</span>
              <Link
                to="/dashboard"
                className="rounded-md bg-[#4a7c59] px-4 py-1.5 font-medium text-white hover:bg-[#3f6b4d]"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-md border border-[#4a7c59] px-4 py-1.5 font-medium text-[#4a7c59] hover:bg-[#EAF1EA]"
            >
              Login
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
