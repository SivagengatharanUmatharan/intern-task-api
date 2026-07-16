const Task = require("../models/Task");
const Intern = require("../models/Intern");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");
const mongoose = require("mongoose");

// @desc    Create a new task
// @route   POST /api/tasks
const createTask = asyncHandler(async (req, res, next) => {
  const { title, description, intern, priority, status, dueDate } = req.body;

  if (!mongoose.Types.ObjectId.isValid(intern)) {
    return next(new ApiError(400, "Invalid Intern ID"));
  }

  const internExists = await Intern.findById(intern);
  if (!internExists) {
    return next(new ApiError(404, "Intern not found"));
  }

  const task = await Task.create({
    title,
    description,
    intern,
    priority,
    status,
    dueDate,
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: task,
  });
});

// @desc    Get all tasks
// @route   GET /api/tasks
const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find()
    .populate("intern", "name email technology status")
    .sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Tasks fetched successfully",
    count: tasks.length,
    data: tasks,
  });
});

// @desc    Get a single task by id
// @route   GET /api/tasks/:id
const getTaskById = asyncHandler(async (req, res, next) => {
  const task = await Task.findById(req.params.id).populate(
    "intern",
    "name email technology status"
  );

  if (!task) {
    return next(new ApiError(404, "Task not found"));
  }

  res.status(200).json({
    success: true,
    message: "Task fetched successfully",
    data: task,
  });
});

// @desc    Update a task
// @route   PUT /api/tasks/:id
const updateTask = asyncHandler(async (req, res, next) => {
  if (req.body.intern) {
    if (!mongoose.Types.ObjectId.isValid(req.body.intern)) {
      return next(new ApiError(400, "Invalid Intern ID"));
    }
    const internExists = await Intern.findById(req.body.intern);
    if (!internExists) {
      return next(new ApiError(404, "Intern not found"));
    }
  }

  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!task) {
    return next(new ApiError(404, "Task not found"));
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
});

// @desc    Delete a task
// @route   DELETE /api/tasks/:id
const deleteTask = asyncHandler(async (req, res, next) => {
  const task = await Task.findByIdAndDelete(req.params.id);

  if (!task) {
    return next(new ApiError(404, "Task not found"));
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
    data: {},
  });
});

module.exports = {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
};
