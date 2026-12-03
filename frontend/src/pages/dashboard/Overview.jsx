import { Link } from "react-router-dom";
import {
  BadgeCheck,
  Briefcase,
  CalendarCheck,
  CircleX,
  PlusCircle,
  Send,
} from "lucide-react";
import useApplications from "../../hooks/useApplications";
import formatDate from "../../lib/formatDate";
import StatCard from "../../components/dashboard/StatCard";
import StatusBadge from "../../components/ui/StatusBadge";
import LinkButton from "../../components/ui/LinkButton";
import Loading from "../../components/ui/Loading";
import EmptyState from "../../components/ui/EmptyState";

// status: null ka matlab sab applications ginni hain
const STATS = [
  { label: "Total Applications", status: null, icon: Briefcase },
  { label: "Applied", status: "applied", icon: Send },
  { label: "Interview", status: "interview", icon: CalendarCheck },
  { label: "Offers", status: "offer", icon: BadgeCheck },
  { label: "Rejected", status: "rejected", icon: CircleX },
];

export default function Overview() {
  const { applications, loading } = useApplications();

  if (loading) return <Loading />;

  if (applications.length === 0) {
    return (
      <EmptyState
        actionTo="/dashboard/add-application"
        actionText="Add Application"
      />
    );
  }

  // Sab se nayi 5 applications
  const recent = [...applications]
    .sort((a, b) => new Date(b.applicationDate) - new Date(a.applicationDate))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <LinkButton
          to="/dashboard/add-application"
          text="Add Application"
          icon={PlusCircle}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {STATS.map(function (stat) {
          const count = stat.status
            ? applications.filter((app) => app.status === stat.status).length
            : applications.length;

          return (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              label={stat.label}
              value={count}
            />
          );
        })}
      </div>

      <div className="rounded-xl border border-[#D5E5D8] bg-white p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-base font-semibold">Recent Applications</h2>
          <Link
            to="/dashboard/all-application"
            className="text-sm font-medium text-[#3c774c] hover:text-green-900 hover:underline"
          >
            View all
          </Link>
        </div>
        <ul className="divide-y divide-[#D5E5D8]">
          {recent.map(function (application) {
            return (
              <li
                key={application._id}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div>
                  <p className="font-semibold">{application.companyName}</p>
                  <p className="text-sm text-gray-600">
                    {application.jobTitle} ·{" "}
                    {formatDate(application.applicationDate)}
                  </p>
                </div>
                <StatusBadge status={application.status} />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
