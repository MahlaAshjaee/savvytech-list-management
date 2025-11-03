import ListItem from "./ListItem";

export default function List({ items, onEdit, onDelete }) {
  return (
    <div>
      {items.length > 0 ? (
        items.map((item) => (
          <ListItem
            key={item.id}
            item={item}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))
      ) : (
        <p className="text-gray-500 text-center mt-4">No items yet</p>
      )}
    </div>
  );
}
