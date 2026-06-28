import { useState, useEffect, useCallback } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import * as taskApi from "./services/api";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await taskApi.getTasks();
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // Auto-dismiss info banners after a few seconds
  useEffect(() => {
    if (!info) return;
    const timer = setTimeout(() => setInfo(""), 3000);
    return () => clearTimeout(timer);
  }, [info]);

  const handleCreateOrUpdate = async (taskData, id) => {
    setError("");
    try {
      if (id) {
        const updated = await taskApi.updateTask(id, taskData);
        setTasks((prev) => prev.map((t) => (t._id === id ? updated : t)));
        setInfo("Task updated.");
        setEditingTask(null);
      } else {
        const created = await taskApi.createTask(taskData);
        setTasks((prev) => [created, ...prev]);
        setInfo("Task added.");
      }
    } catch (err) {
      setError(err.message);
      throw err; // let the form know submission failed (keeps it open)
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === "completed" ? "pending" : "completed";
    setError("");
    try {
      const updated = await taskApi.updateTask(task._id, {
        status: nextStatus,
      });
      setTasks((prev) => prev.map((t) => (t._id === task._id ? updated : t)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    const confirmed = window.confirm("Delete this task? This can't be undone.");
    if (!confirmed) return;

    try {
      await taskApi.deleteTask(id);
      setTasks((prev) => prev.filter((t) => t._id !== id));
      if (editingTask?._id === id) setEditingTask(null);
      setInfo("Task deleted.");
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingTask(null);

  const filteredTasks =
    activeFilter === "all"
      ? tasks
      : tasks.filter((t) => t.status === activeFilter);

  const remainingCount = tasks.filter((t) => t.status !== "completed").length;

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-header__title">
          Task<span>Tracker</span>
        </h1>
        <span className="app-header__count">
          {remainingCount} open / {tasks.length} total
        </span>
      </header>

      {error && (
        <div className="banner banner--error">
          <span>{error}</span>
          <button onClick={() => setError("")}>Dismiss</button>
        </div>
      )}
      {info && (
        <div className="banner banner--info">
          <span>{info}</span>
          <button onClick={() => setInfo("")}>Dismiss</button>
        </div>
      )}

      <TaskForm
        onSubmit={handleCreateOrUpdate}
        editingTask={editingTask}
        onCancelEdit={handleCancelEdit}
      />

      <TaskList
        tasks={filteredTasks}
        loading={loading}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        onToggleComplete={handleToggleComplete}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
