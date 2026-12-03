import { PlusCircle } from "lucide-react";
import LinkButton from "./LinkButton";

export default function EmptyState({
  title = "No applications yet",
  text = "Add your first job application to get started.",
  actionTo,
  actionText,
}) {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center text-gray-500">
      <div>
        <p className="text-lg font-medium">{title}</p>
        <p className="text-sm">{text}</p>
      </div>
      {actionTo && (
        <LinkButton to={actionTo} text={actionText} icon={PlusCircle} />
      )}
    </div>
  );
}
