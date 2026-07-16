const express = require("express");
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");
const { validateObjectId } = require("../middleware/validateRequest");

const router = express.Router();

router.route("/").post(createTask).get(getTasks);

router
  .route("/:id")
  .get(validateObjectId("id"), getTaskById)
  .put(validateObjectId("id"), updateTask)
  .delete(validateObjectId("id"), deleteTask);

module.exports = router;
