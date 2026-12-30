const express = require("express");
const { body } = require("express-validator");
const {
  createTask, getTasks, getTaskStats, getTaskById, updateTask, deleteTask,
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");
const validate = require("../middleware/validate");

const router = express.Router();

router.use(protect); // all task routes require login

router.get("/stats", getTaskStats);

router
  .route("/")
  .get(getTasks)
  .post(
    [
      body("title").trim().notEmpty().withMessage("Title is required"),
      body("status").optional().isIn(["todo", "in-progress", "done"]),
      body("priority").optional().isIn(["low", "medium", "high"]),
    ],
    validate,
    createTask
  );

router.route("/:id").get(getTaskById).put(updateTask).delete(deleteTask);

module.exports = router;
