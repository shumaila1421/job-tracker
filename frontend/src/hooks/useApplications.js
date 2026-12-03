import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getApplication } from "../services/application.service";

// Applications fetch karne ka code ek hi jagah, taa k har page main repeat na ho
export default function useApplications() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    async function fetchApplications() {
      try {
        const data = await getApplication();
        setApplications(data.application);
      } catch {
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    }
    fetchApplications();
  }, []);

  return { applications, setApplications, loading };
}
