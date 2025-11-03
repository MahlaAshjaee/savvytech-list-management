import EmptyStateImage from "../assets/empty-state.svg";

export default function EmptyState({ message }) {
  return (
    <div className="flex flex-col items-center text-gray-500 mt-10">
      <img
        src={EmptyStateImage}
        alt="Empty list"
        className="w-40 mb-3 opacity-80"
      />
      <p className="text-center">
        {message || "No items added yet. Click “Create Item” to start."}
      </p>
    </div>
  );
}
