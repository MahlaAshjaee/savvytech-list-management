import Navbar from "../components/Navbar";
import ListItem from "../components/ListItem";
import Modal from "../components/Modal";
import EmptyState from "../components/EmptyState";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import { useState } from "react";

export default function ListManagement({
  items,
  onEdit,
  onDelete,
  onCreate,
  isModalOpen,
  setIsModalOpen,
  formData,
  setFormData,
  errors,
  handleSubmit,
}) {
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  function requestDelete(item) {
    setItemToDelete(item);
    setDeleteConfirmOpen(true);
  }

  function handleConfirmDelete() {
    onDelete(itemToDelete.id);
    setItemToDelete(null);
    setDeleteConfirmOpen(false);
  }
  return (
    <div className="pb-12">
      <Navbar onCreate={onCreate} />

      <div className="mt-6 space-y-4 px-12 pt-36">
        {items.length === 0 ? (
          <EmptyState message="No items yet — go ahead and create one!" />
        ) : (
          items.map((item) => (
            <ListItem
              key={item.id}
              item={item}
              onEdit={onEdit}
              onDelete={() => requestDelete(item)}
            />
          ))
        )}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        formData={formData}
        setFormData={setFormData}
        errors={errors}
      />
      <DeleteConfirmModal
        isOpen={deleteConfirmOpen}
        itemTitle={itemToDelete?.title}
        onClose={() => setDeleteConfirmOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
