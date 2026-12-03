export default function Button({ text, type, onClick = () => {} }) {
  return (
    <button
      onClick={onClick}
      type={type}
      className="w-fit h-fit bg-[#4a7c59] text-white px-4 py-2.5 rounded-md font-semibold hover:bg-[#3f6b4d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4a7c59] transition-colors"
    >
      {text}
    </button>
  );
}
