const STATUS_STYLES = {
  applied: "bg-blue-100 text-blue-700",
  interview: "bg-yellow-100 text-yellow-700",
  offer: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-semibold capitalize ${
        STATUS_STYLES[status] || "bg-gray-100 text-gray-900"
      }`}
    >
      {status}
    </span>
  );
}
