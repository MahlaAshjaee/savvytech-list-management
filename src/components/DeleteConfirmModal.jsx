export default function DeleteConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  itemTitle,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">
      <div className="bg-white rounded-xl shadow-xl w-[90%] max-w-sm p-6 text-center animate-fadeIn">
        <h2 className="text-lg font-semibold text-gray-800">
          Are you sure you want to delete
          <span className="block text-rose-600 font-bold mt-2">
            {itemTitle}?
          </span>
        </h2>

        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 transition"
          >
            Cancel
          </button>

          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className="px-4 py-2 rounded-lg bg-rose-600 text-white hover:bg-rose-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
