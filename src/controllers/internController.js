const Intern = require("../models/Intern");
const Task = require("../models/Task");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

// @desc    Create a new intern
// @route   POST /api/interns
const createIntern = asyncHandler(async (req, res) => {
  const { name, email, technology, status } = req.body;

  const intern = await Intern.create({ name, email, technology, status });

  res.status(201).json({
    success: true,
    message: "Intern created successfully",
    data: intern,
  });
});

// @desc    Get all interns
// @route   GET /api/interns
const getInterns = asyncHandler(async (req, res) => {
  const interns = await Intern.find().sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    message: "Interns fetched successfully",
    count: interns.length,
    data: interns,
  });
});

// @desc    Get a single intern by id
// @route   GET /api/interns/:id
const getInternById = asyncHandler(async (req, res, next) => {
  const intern = await Intern.findById(req.params.id);

  if (!intern) {
    return next(new ApiError(404, "Intern not found"));
  }

  res.status(200).json({
    success: true,
    message: "Intern fetched successfully",
    data: intern,
  });
});

// @desc    Update an intern
// @route   PUT /api/interns/:id
const updateIntern = asyncHandler(async (req, res, next) => {
  const intern = await Intern.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!intern) {
    return next(new ApiError(404, "Intern not found"));
  }

  res.status(200).json({
    success: true,
    message: "Intern updated successfully",
    data: intern,
  });
});

// @desc    Delete an intern
// @route   DELETE /api/interns/:id
const deleteIntern = asyncHandler(async (req, res, next) => {
  const intern = await Intern.findByIdAndDelete(req.params.id);

  if (!intern) {
    return next(new ApiError(404, "Intern not found"));
  }

  res.status(200).json({
    success: true,
    message: "Intern deleted successfully",
    data: {},
  });
});

// @desc    Get all tasks assigned to a specific intern
// @route   GET /api/interns/:id/tasks
const getInternTasks = asyncHandler(async (req, res, next) => {
  const intern = await Intern.findById(req.params.id);

  if (!intern) {
    return next(new ApiError(404, "Intern not found"));
  }

  const tasks = await Task.find({ intern: req.params.id }).sort({
    createdAt: -1,
  });

  res.status(200).json({
    success: true,
    message: "Tasks fetched successfully",
    count: tasks.length,
    data: tasks,
  });
});

module.exports = {
  createIntern,
  getInterns,
  getInternById,
  updateIntern,
  deleteIntern,
  getInternTasks,
};
