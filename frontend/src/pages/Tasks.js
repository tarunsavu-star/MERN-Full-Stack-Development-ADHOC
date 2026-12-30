import React, { useEffect, useState, useCallback } from "react";
import TaskCard from "../components/TaskCard";
import TaskForm from "../components/TaskForm";
import { taskService } from "../services/api";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [error, setError] = useState("");

  const loadTasks = useCallback(async () => {
    try {
      const res = await taskService.getTasks({
        search: search || undefined,
        status: statusFilter || undefined,
        page,
        limit: 9,
      });
      setTasks(res.data);
      setPages(res.pages || 1);
    } catch (err) {
      setError("Could not load tasks.");
    }
  }, [search, statusFilter, page]);

  useEffect(() => { loadTasks(); }, [loadTasks]);

  const handleSubmit = async (data) => {
    if (editing) await taskService.updateTask(editing._id, data);
    else await taskService.createTask(data);
    setShowForm(false);
    setEditing(null);
    loadTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this task?")) {
      await taskService.deleteTask(id);
      loadTasks();
    }
  };

  const handleStatusChange = async (task, status) => {
    await taskService.updateTask(task._id, { status });
    loadTasks();
  };

  return (
    <div>
      <div className="page-header">
        <h1>My Tasks</h1>
        <button className="btn btn-primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          + New Task
        </button>
      </div>
      <div className="filters">
        <input placeholder="Search tasks..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} />
        <select value={statusFilter} onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}>
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="in-progress">In Progress</option>
          <option value="done">Done</option>
        </select>
      </div>
      {error && <p className="error">{error}</p>}
      {showForm && (
        <TaskForm
          initialData={editing}
          onSubmit={handleSubmit}
          onCancel={() => { setShowForm(false); setEditing(null); }}
        />
      )}
      <div className="task-grid">
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onEdit={(t) => { setEditing(t); setShowForm(true); }}
            onDelete={handleDelete}
            onStatusChange={handleStatusChange}
          />
        ))}
      </div>
      {tasks.length === 0 && <p className="empty">No tasks found.</p>}
      <div className="pagination">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</button>
        <span>Page {page} of {pages}</span>
        <button disabled={page >= pages} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
};

export default Tasks;
