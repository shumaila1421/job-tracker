import { Search } from "lucide-react";
import { STATUS_OPTIONS } from "../lib/constants";

export default function SearchFilter({
  search,
  setSearch,
  status,
  setStatus,
}) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:flex-row">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by company, job title or location"
          className="w-full rounded-md border border-gray-300 bg-white py-2.5 pl-10 pr-3 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a7c59]"
        />
      </div>

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
        className="rounded-md border border-gray-300 bg-white px-3 py-2.5 capitalize focus:outline-none focus:ring-2 focus:ring-[#4a7c59] sm:w-48"
      >
        <option value="all">All Status</option>
        {STATUS_OPTIONS.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
    </div>
  );
}
