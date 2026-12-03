import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import useApplications from "../../hooks/useApplications";
import useApplicationFilter from "../../hooks/useApplicationFilter";
import { deleteApplication } from "../../services/application.service";
import showDeleteConfirm from "../../lib/showDeleteConfirm";
import ApplicationTable from "../../components/ApplicationTable";
import SearchFilter from "../../components/SearchFilter";
import Loading from "../../components/ui/Loading";
import EmptyState from "../../components/ui/EmptyState";

export default function ManageApplications() {
  const { applications, setApplications, loading } = useApplications();
  const { search, setSearch, status, setStatus, filtered } =
    useApplicationFilter(applications);
  const navigate = useNavigate();

  // Edit par click: application ka data state main bhej kar edit page kholo
  function handleEdit(application) {
    navigate("/dashboard/manage-application/edit", { state: application });
  }

  // Asal delete (backend se + list se)
  async function deleteNow(id) {
    try {
      await deleteApplication(id);
      setApplications((prev) => prev.filter((app) => app._id !== id));
      toast.success("Application deleted");
    } catch {
      toast.error("Failed to delete application");
    }
  }

  // Trash par click: pehle confirmation toaster, phir delete
  function handleDelete(id) {
    showDeleteConfirm(function () {
      deleteNow(id);
    });
  }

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
        <ApplicationTable
          applications={filtered}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </>
  );
}
