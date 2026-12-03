import { Link } from "react-router-dom";

const VARIANTS = {
  primary: "bg-[#4a7c59] text-white hover:bg-[#3f6b4d]",
  outline: "border border-[#4a7c59] text-[#4a7c59] hover:bg-[#EAF1EA]",
};

const SIZES = {
  md: "px-4 py-2.5",
  sm: "px-3 py-2 text-sm",
};

// Button jaisa dikhne wala link, jo kisi doosre page par le jata hai
export default function LinkButton({
  to,
  text,
  icon: Icon,
  variant = "primary",
  size = "md",
}) {
  return (
    <Link
      to={to}
      className={`inline-flex h-fit w-fit items-center gap-2 rounded-md font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-[#4a7c59] focus:ring-offset-2 ${VARIANTS[variant]} ${SIZES[size]}`}
    >
      {Icon && <Icon size={18} />}
      {text}
    </Link>
  );
}
