export default function StatCard({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-[#D5E5D8] bg-white p-4">
      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#EAF1EA] text-[#4a7c59]">
        <Icon size={22} strokeWidth={1.75} />
      </span>
      <div>
        <p className="text-2xl font-bold leading-none">{value}</p>
        <p className="mt-1 text-sm text-gray-600">{label}</p>
      </div>
    </div>
  );
}
