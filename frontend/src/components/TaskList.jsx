import TaskItem from "./TaskItem";

const FILTERS = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in-progress", label: "In progress" },
  { value: "completed", label: "Completed" },
];

function TaskList({
  tasks,
  loading,
  activeFilter,
  onFilterChange,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner" />
        Loading tasks…
      </div>
    );
  }

  return (
    <>
      <div className="filter-bar">
        {FILTERS.map((filter) => (
          <button
            key={filter.value}
            type="button"
            className={`filter-chip ${
              activeFilter === filter.value ? "active" : ""
            }`}
            onClick={() => onFilterChange(filter.value)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state__mark">✦</div>
          <p>
            {activeFilter === "all"
              ? "No tasks yet. Add your first one above."
              : `No ${activeFilter.replace("-", " ")} tasks.`}
          </p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default TaskList;
