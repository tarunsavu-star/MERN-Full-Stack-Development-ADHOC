import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { taskService } from "../services/api";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({ total: 0, todo: 0, "in-progress": 0, done: 0 });
  const [recent, setRecent] = useState([]);

  useEffect(() => {
    taskService.getStats().then((res) => setStats(res.data)).catch(() => {});
    taskService.getTasks({ limit: 5 }).then((res) => setRecent(res.data)).catch(() => {});
  }, []);

  const completion = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div>
      <h1>Hello, {user?.name}</h1>
      <p className="subtitle">Here is your productivity overview.</p>
      <div className="stats-grid">
        <div className="stat-card"><h2>{stats.total}</h2><p>Total Tasks</p></div>
        <div className="stat-card"><h2>{stats.todo}</h2><p>To Do</p></div>
        <div className="stat-card"><h2>{stats["in-progress"]}</h2><p>In Progress</p></div>
        <div className="stat-card"><h2>{stats.done}</h2><p>Completed</p></div>
      </div>
      <div className="progress-wrap">
        <p>Completion: {completion}%</p>
        <div className="progress-bar"><div style={{ width: `${completion}%` }} /></div>
      </div>
      <h2>Recent Tasks</h2>
      {recent.length === 0 ? (
        <p>No tasks yet. <Link to="/tasks">Create your first task</Link></p>
      ) : (
        <ul className="recent-list">
          {recent.map((t) => <li key={t._id}>{t.title} - <em>{t.status}</em></li>)}
        </ul>
      )}
    </div>
  );
};

export default Dashboard;
