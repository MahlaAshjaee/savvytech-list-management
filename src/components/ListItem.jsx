export default function ListItem({ item, onEdit, onDelete }) {
  return (
    <div
      className="flex justify-between items-center p-7 rounded-xl border border-gray-200 
                 mb-4 bg-white shadow-md hover:shadow-lg transition-all duration-300 
                 hover:-translate-y-0.5 hover:border-indigo-200"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-500">Title:</span>
          <h3 className="text-lg font-semibold text-gray-700">
            {item.title}
          </h3>
        </div>

        <div className="flex items-center gap-2 mb-1">
          <span className="text-sm font-medium text-gray-500">Subtitle:</span>
          <p className="text-sm text-gray-700">{item.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-medium text-gray-400">Created:</span>
          <span className="text-xs text-gray-500 italic">{item.date}</span>
        </div>
      </div>

      <div className="flex gap-2 self-start">
        <button
          onClick={() => onEdit(item)}
          className="px-4 py-1.5 text-sm font-medium text-white rounded-md 
                     bg-amber-500 hover:bg-amber-600 shadow-sm hover:shadow-md 
                     transition-transform active:scale-95"
        >
          Edit
        </button>

        <button
          onClick={() => onDelete(item.id)}
          className="px-4 py-1.5 text-sm font-medium text-white rounded-md 
                     bg-red-500 hover:bg-red-600 shadow-sm hover:shadow-md 
                     transition-transform active:scale-95"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
