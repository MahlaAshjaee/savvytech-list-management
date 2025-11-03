export default function ValidationMessage({ text }) {
  if (!text) return null;

  return <p className="text-red-500 text-sm mt-1 ml-1 animate-pulse">{text}</p>;
}
