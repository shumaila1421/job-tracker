export default function Cards({ icon, title, text }) {
  const Icon = icon;

  return (
    <div className="rounded-lg border border-[#D5E5D8] bg-white p-6">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-md bg-[#EAF1EA] text-[#4a7c59]">
        <Icon size={20} />
      </div>
      <h3 className="font-semibold">{title}</h3>
      <p className="mt-2 text-sm text-gray-600">{text}</p>
    </div>
  );
}
