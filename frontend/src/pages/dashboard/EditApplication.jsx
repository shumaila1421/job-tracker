import { Navigate, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ApplicationForm from "../../components/ApplicationForm";
import { editApplication } from "../../services/application.service";

export default function EditApplication() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) return <Navigate to="/dashboard/manage-application" replace />;

  async function onSubmit(formData) {
    const { companyName, jobTitle, location, jobUrl, notes, status } = formData;
    try {
      await editApplication(
        { companyName, jobTitle, location, jobUrl, notes, status },
        state._id,
      );
      toast.success("Application updated successfully");
      navigate("/dashboard/manage-application");
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update application",
      );
    }
  }

  return (
    <ApplicationForm
      defaultValues={state}
      onSubmit={onSubmit}
      buttonText="Update Application"
      cancelTo="/dashboard/manage-application"
    />
  );
}
