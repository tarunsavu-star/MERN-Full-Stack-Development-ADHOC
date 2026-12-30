const Task = require("../models/Task");

// @desc    Create a task
// @route   POST /api/tasks
// @access  Private
const createTask = async (req, res, next) => {
  try {
    const { title, description, status, priority, category, dueDate } = req.body;
    const task = await Task.create({
      user: req.user._id, title, description, status, priority, category, dueDate,
    });
    res.status(201).json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Get tasks with filters, search, sorting and pagination
// @route   GET /api/tasks?status=todo&priority=high&search=report&page=1&limit=10&sort=-createdAt
// @access  Private
const getTasks = async (req, res, next) => {
  try {
    const { status, priority, category, search, sort = "-createdAt" } = req.query;
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit, 10) || 10, 100);

    const filter = { user: req.user._id };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    const total = await Task.countDocuments(filter);
    const tasks = await Task.find(filter)
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(limit);

    res.json({
      success: true,
      count: tasks.length,
      total,
      page,
      pages: Math.ceil(total / limit),
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get task statistics for the dashboard
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = async (req, res, next) => {
  try {
    const stats = await Task.aggregate([
      { $match: { user: req.user._id } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]);
    const summary = { todo: 0, "in-progress": 0, done: 0, total: 0 };
    stats.forEach((s) => { summary[s._id] = s.count; summary.total += s.count; });
    res.json({ success: true, data: summary });
  } catch (error) {
    next(error);
  }
};

const findOwnTask = async (req, res) => {
  const task = await Task.findById(req.params.id);
  if (!task) {
    res.status(404).json({ success: false, message: "Task not found" });
    return null;
  }
  if (task.user.toString() !== req.user._id.toString()) {
    res.status(403).json({ success: false, message: "Not authorized to access this task" });
    return null;
  }
  return task;
};

// @desc    Get a single task
// @route   GET /api/tasks/:id
// @access  Private
const getTaskById = async (req, res, next) => {
  try {
    const task = await findOwnTask(req, res);
    if (task) res.json({ success: true, data: task });
  } catch (error) {
    next(error);
  }
};

// @desc    Update a task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = async (req, res, next) => {
  try {
    const task = await findOwnTask(req, res);
    if (!task) return;
    const fields = ["title", "description", "status", "priority", "category", "dueDate"];
    fields.forEach((f) => { if (req.body[f] !== undefined) task[f] = req.body[f]; });
    if (task.status === "done" && !task.completedAt) task.completedAt = new Date();
    if (task.status !== "done") task.completedAt = undefined;
    const updated = await task.save();
    res.json({ success: true, data: updated });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = async (req, res, next) => {
  try {
    const task = await findOwnTask(req, res);
    if (!task) return;
    await task.deleteOne();
    res.json({ success: true, message: "Task deleted" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createTask, getTasks, getTaskStats, getTaskById, updateTask, deleteTask };
