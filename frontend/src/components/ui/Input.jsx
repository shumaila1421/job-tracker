import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function Input({
  placeholder,
  type,
  label,
  register,
  name,
  rules,
  error,
}) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="flex flex-col gap-1.5 my-4">
      <label htmlFor={name} className="text-sm font-medium text-gray-800">
        {label}
      </label>

      <div className="relative">
        <input
          id={name}
          {...register(name, rules)}
          className="w-full border border-gray-300 px-3 py-2.5 pr-11 rounded-md text-[#37352f] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#4a7c59] focus:border-[#4a7c59]"
          type={isPassword && show ? "text" : type}
          placeholder={placeholder}
        />

        {error && <p className="text-xs text-red-600">{error}</p>}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-800"
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>
    </div>
  );
}
