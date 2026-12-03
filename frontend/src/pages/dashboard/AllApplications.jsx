import { CalendarDays, MapPin } from "lucide-react";
import useApplications from "../../hooks/useApplications";
import useApplicationFilter from "../../hooks/useApplicationFilter";
import formatDate from "../../lib/formatDate";
import SearchFilter from "../../components/SearchFilter";
import StatusBadge from "../../components/ui/StatusBadge";
import Loading from "../../components/ui/Loading";
import EmptyState from "../../components/ui/EmptyState";

export default function AllApplications() {
  const { applications, loading } = useApplications();
  const { search, setSearch, status, setStatus, filtered } =
    useApplicationFilter(applications);

  if (loading) return <Loading />;

  if (applications.length === 0) {
    return (
      <EmptyState
        actionTo="/dashboard/add-application"
        actionText="Add Application"
      />
    );
  }

  return (
    <>
      <SearchFilter
        search={search}
        setSearch={setSearch}
        status={status}
        setStatus={setStatus}
      />

      {filtered.length === 0 ? (
        <EmptyState
          title="No matching applications"
          text="Try a different search or status."
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map(function (application) {
            const url = application.jobUrl?.startsWith("http")
              ? application.jobUrl
              : `https://${application.jobUrl}`;

            return (
              <div
                key={application._id}
                className="flex flex-col gap-3 rounded-xl border border-[#D5E5D8] bg-white p-4 transition hover:shadow-md"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-bold">
                      {application.companyName}
                    </h2>
                    <p className="text-sm text-gray-800">
                      {application.jobTitle}
                    </p>
                  </div>
                  <StatusBadge status={application.status} />
                </div>

                <div className="space-y-1 text-sm">
                  <p className="flex items-center gap-2">
                    <MapPin size={16} className="text-[#4a7c59]" />
                    {application.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <CalendarDays size={16} className="text-[#4a7c59]" />
                    {formatDate(application.applicationDate)}
                  </p>
                  {application.jobUrl && (
                    <a
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block text-[#3c774c] hover:text-green-900 hover:underline"
                    >
                      View job post
                    </a>
                  )}
                </div>

                {application.notes && (
                  <p className="line-clamp-2 rounded-md bg-[#F3F7F2] p-2 text-sm text-gray-800">
                    {application.notes}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
