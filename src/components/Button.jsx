export default function Button({
  label,
  onClick,
  type = "button",
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-4 py-2 rounded-md font-semibold text-white transition
   bg-primary hover:bg-primary-dark ${className}`}
    >
      {label}
    </button>
  );
}
