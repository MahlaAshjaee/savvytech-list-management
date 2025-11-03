import useListManager from "./hooks/useListManager";
import ListManagement from "./pages/ListManagement";

export default function App() {
  const {
    items,
    handleEdit,
    handleDelete,
    handleCreate,
    isModalOpen,
    formData,
    setFormData,
    errors,
    setIsModalOpen,
    handleSubmit,
  } = useListManager();

  return (
    <ListManagement
      items={items}
      onEdit={handleEdit}
      onDelete={handleDelete}
      onCreate={handleCreate}
      isModalOpen={isModalOpen}
      formData={formData}
      setFormData={setFormData}
      errors={errors}
      setIsModalOpen={setIsModalOpen}
      handleSubmit={handleSubmit}
    />
  );
}
