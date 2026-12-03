import { useState } from "react";

// Search aur status filter ka kaam. Pages ko bas "filtered" list chahiye.
export default function useApplicationFilter(applications) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  const text = search.trim().toLowerCase();

  const filtered = applications.filter(function (application) {
    const matchesStatus = status === "all" || application.status === status;

    const matchesSearch = [
      application.companyName,
      application.jobTitle,
      application.location,
    ]
      .join(" ")
      .toLowerCase()
      .includes(text);

    return matchesStatus && matchesSearch;
  });

  return { search, setSearch, status, setStatus, filtered };
}
