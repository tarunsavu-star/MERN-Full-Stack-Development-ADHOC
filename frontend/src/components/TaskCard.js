import React from "react";

const priorityClass = { low: "badge-green", medium: "badge-yellow", high: "badge-red" };

const TaskCard = ({ task, onEdit, onDelete, onStatusChange }) => (
  <div className="task-card">
    <div className="task-card-header">
      <h3>{task.title}</h3>
      <span className={`badge ${priorityClass[task.priority]}`}>{task.priority}</span>
    </div>
    {task.description && <p className="task-desc">{task.description}</p>}
    <div className="task-meta">
      <span>{task.category}</span>
      {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
    </div>
    <div className="task-actions">
      <select value={task.status} onChange={(e) => onStatusChange(task, e.target.value)}>
        <option value="todo">To Do</option>
        <option value="in-progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button className="btn btn-outline" onClick={() => onEdit(task)}>Edit</button>
      <button className="btn btn-danger" onClick={() => onDelete(task._id)}>Delete</button>
    </div>
  </div>
);

export default TaskCard;
