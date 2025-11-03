export default function Navbar({ onCreate }) {
  return (
    <div
      className="fixed top-0 left-0 w-full flex items-center justify-between bg-white border-b border-gray-200 
                 px-12 py-8 shadow-md z-50"
    >
      <h1 className="text-xl font-bold text-indigo-700 tracking-tight">
        List Management
      </h1>

      <button
        onClick={onCreate}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md
                   shadow-sm hover:shadow-md transition-all active:scale-95"
      >
         Create Item
      </button>
    </div>
  );
}
