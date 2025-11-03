import { useEffect, useState } from "react";
import { formatDate } from "../utils/dateFormatter";

export default function useListManager() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("savvytech_items");
    return saved ? JSON.parse(saved) : [];
  });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    id: null,
    title: "",
    subtitle: "",
  });

    useEffect(() => {
      localStorage.setItem("savvytech_items", JSON.stringify(items));
    }, [items]);

  const resetForm = () => setFormData({ id: null, title: "", subtitle: "" });

  const validateForm = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Title is required.";
    if (!formData.subtitle.trim()) newErrors.subtitle = "Subtitle is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleCreate = () => {
    resetForm();
    setErrors({});
    setIsModalOpen(true);
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    if (formData.id) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === formData.id ? { ...item, ...formData } : item
        )
      );
    } else {
      setItems((prev) => [
        ...prev,
        { ...formData, id: Date.now(), date: formatDate() },
      ]);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const handleEdit = (item) => {
    setFormData(item);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    items,
    isModalOpen,
    formData,
    errors,
    setFormData,
    setIsModalOpen,
    handleCreate,
    handleSubmit,
    handleEdit,
    handleDelete,
  };
}
