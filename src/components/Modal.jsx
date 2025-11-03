import Button from "./Button";
import InputField from "./InputField";
import ValidationMessage from "./ValidationMessage";

export default function Modal({
  isOpen,
  onClose,
  onSubmit,
  formData,
  setFormData,
  errors,
}) {
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };
  const actionLabel = formData.id ? "Edit" : "Create";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl p-7 w-96 shadow-lg animate-in fade-in duration-200">
        <h2 className="text-xl font-semibold mb-4">
          {formData.id ? "Edit Item" : "Create Item"}
        </h2>
        <form onSubmit={handleSubmit}>
          <InputField
            label="Title"
            value={formData.title}
            onChange={(v) => setFormData({ ...formData, title: v })}
            placeholder="Enter title"
          />
          {errors.title && <ValidationMessage text={errors.title} />}

          <InputField
            label="Subtitle"
            value={formData.subtitle}
            onChange={(v) => setFormData({ ...formData, subtitle: v })}
            placeholder="Enter subtitle"
          />
          {errors.subtitle && <ValidationMessage text={errors.subtitle} />}

          <div className="flex justify-end gap-3 mt-6">
            <Button
              label="Cancel"
              onClick={onClose}
              className="bg-gray-400 hover:bg-gray-500"
            />
            <Button
              label={actionLabel}
              type="submit"
              className={
                actionLabel === "Edit"
                  ? "bg-amber-500 hover:bg-amber-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }
            />
          </div>
        </form>
      </div>
    </div>
  );
}
