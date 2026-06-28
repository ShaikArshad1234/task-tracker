import { useState, useEffect } from "react";

const INITIAL_STATE = {
  title: "",
  description: "",
  status: "pending",
  priority: "medium",
  dueDate: "",
};

// Validates a single field; returns an error string or "" if valid
const validateField = (name, value) => {
  if (name === "title") {
    const trimmed = value.trim();
    if (!trimmed) return "Title is required.";
    if (trimmed.length < 3) return "Title must be at least 3 characters.";
    if (trimmed.length > 100) return "Title cannot exceed 100 characters.";
  }
  if (name === "description" && value.length > 500) {
    return "Description cannot exceed 500 characters.";
  }
  return "";
};

/**
 * TaskForm handles both creating a new task and editing an existing one.
 * Pass `editingTask` to pre-fill the form in edit mode; pass `onCancelEdit`
 * to let the user back out of editing.
 */
function TaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || "",
        description: editingTask.description || "",
        status: editingTask.status || "pending",
        priority: editingTask.priority || "medium",
        dueDate: editingTask.dueDate
          ? editingTask.dueDate.substring(0, 10)
          : "",
      });
      setErrors({});
    } else {
      setFormData(INITIAL_STATE);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Live-clear error as the user fixes the field
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const validateAll = () => {
    const newErrors = {
      title: validateField("title", formData.title),
      description: validateField("description", formData.description),
    };
    setErrors(newErrors);
    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateAll()) return;

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        dueDate: formData.dueDate || null,
      };
      await onSubmit(payload, editingTask?._id);
      if (!editingTask) {
        setFormData(INITIAL_STATE);
      }
    } finally {
      setSubmitting(false);
    }
  };

  const isEditing = Boolean(editingTask);

  return (
    <form className="task-form" onSubmit={handleSubmit} noValidate>
      <h2 className="task-form__heading">
        <span className="pip" />
        {isEditing ? "Edit task" : "New task"}
      </h2>

      <div className="field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          name="title"
          type="text"
          placeholder="e.g. Write project proposal"
          value={formData.title}
          onChange={handleChange}
          className={errors.title ? "has-error" : ""}
          maxLength={100}
        />
        {errors.title && <div className="field-error">{errors.title}</div>}
      </div>

      <div className="field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Add any helpful detail (optional)"
          value={formData.description}
          onChange={handleChange}
          className={errors.description ? "has-error" : ""}
          maxLength={500}
        />
        <div className="char-count">{formData.description.length}/500</div>
        {errors.description && (
          <div className="field-error">{errors.description}</div>
        )}
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option value="pending">Pending</option>
            <option value="in-progress">In progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div className="field">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="dueDate">Due date</label>
        <input
          id="dueDate"
          name="dueDate"
          type="date"
          value={formData.dueDate}
          onChange={handleChange}
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting
            ? isEditing
              ? "Saving…"
              : "Adding…"
            : isEditing
            ? "Save changes"
            : "Add task"}
        </button>
        {isEditing && (
          <button
            type="button"
            className="btn btn-ghost"
            onClick={onCancelEdit}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;
