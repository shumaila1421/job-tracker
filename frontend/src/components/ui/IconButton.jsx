const VARIANTS = {
  edit: "text-[#4a7c59] hover:bg-[#EAF1EA] hover:text-green-900",
  delete: "text-red-600 hover:bg-red-50 hover:text-red-800",
};

export default function IconButton({
  icon: Icon,
  label,
  onClick,
  variant = "edit",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      className={`rounded-md p-2 transition-colors ${VARIANTS[variant]}`}
    >
      <Icon size={18} strokeWidth={1.75} />
    </button>
  );
}
