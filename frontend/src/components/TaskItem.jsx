const formatDueDate = (dueDate) => {
  if (!dueDate) return null;
  const date = new Date(dueDate);
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  const isCompleted = task.status === "completed";
  const dueLabel = formatDueDate(task.dueDate);

  return (
    <div className={`task-card ${isCompleted ? "completed" : ""}`}>
      <button
        type="button"
        className={`task-checkbox ${isCompleted ? "checked" : ""}`}
        aria-label={isCompleted ? "Mark as not completed" : "Mark as completed"}
        onClick={() => onToggleComplete(task)}
      >
        {isCompleted && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <path
              d="M5 13l4 4L19 7"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>

      <div className="task-body">
        <div className="task-title-row">
          <h3 className="task-title">{task.title}</h3>
        </div>

        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="tag-row">
          <span className={`tag tag-status-${task.status}`}>
            {task.status.replace("-", " ")}
          </span>
          <span className={`tag tag-priority-${task.priority}`}>
            {task.priority}
          </span>
          {dueLabel && <span className="tag tag-due">Due {dueLabel}</span>}
        </div>
      </div>

      <div className="task-actions">
        <button
          type="button"
          className="icon-btn"
          aria-label="Edit task"
          onClick={() => onEdit(task)}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 20h9"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <button
          type="button"
          className="icon-btn danger"
          aria-label="Delete task"
          onClick={() => onDelete(task._id)}
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
            <path
              d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default TaskItem;
