export default function InputField({ label, value, onChange, placeholder }) {
  return (
    <div className="flex flex-col mb-3">
      <label className="text-sm mb-1 font-medium">{label}</label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="border rounded-md px-3 py-2 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
