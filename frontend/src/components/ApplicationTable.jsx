import { Pencil, Trash2 } from "lucide-react";
import IconButton from "./ui/IconButton";
import StatusBadge from "./ui/StatusBadge";
import formatDate from "../lib/formatDate";

const HEADINGS = [
  "Company",
  "Job Title",
  "Location",
  "Applied On",
  "Status",
  "Actions",
];

export default function ApplicationTable({ applications, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#D5E5D8] bg-white">
      <table className="w-full min-w-[700px] text-left text-sm">
        <thead className="bg-[#EAF1EA] text-gray-800">
          <tr>
            {HEADINGS.map(function (heading) {
              return (
                <th key={heading} className="px-4 py-3 font-semibold">
                  {heading}
                </th>
              );
            })}
          </tr>
        </thead>

        <tbody className="divide-y divide-[#D5E5D8]">
          {applications.map(function (application) {
            return (
              <tr key={application._id} className="hover:bg-[#F3F7F2]">
                <td className="px-4 py-3 font-semibold">
                  {application.companyName}
                </td>
                <td className="px-4 py-3">{application.jobTitle}</td>
                <td className="px-4 py-3">{application.location}</td>
                <td className="px-4 py-3">
                  {formatDate(application.applicationDate)}
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={application.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1">
                    <IconButton
                      icon={Pencil}
                      label="Edit"
                      variant="edit"
                      onClick={() => onEdit(application)}
                    />
                    <IconButton
                      icon={Trash2}
                      label="Delete"
                      variant="delete"
                      onClick={() => onDelete(application._id)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
