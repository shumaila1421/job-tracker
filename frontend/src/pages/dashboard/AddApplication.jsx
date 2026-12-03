import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import ApplicationForm from "../../components/ApplicationForm";
import { createApplication } from "../../services/application.service";

export default function AddApplication() {
  const navigate = useNavigate();

  async function onSubmit(formData) {
    try {
      await createApplication(formData);
      toast.success("Application added successfully");
      navigate("/dashboard/all-application");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add application");
    }
  }

  return (
    <ApplicationForm
      onSubmit={onSubmit}
      buttonText="Add Application"
      cancelTo="/dashboard/all-application"
    />
  );
}
