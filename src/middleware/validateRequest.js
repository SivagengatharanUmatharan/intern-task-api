const mongoose = require("mongoose");
const ApiError = require("../utils/ApiError");

// Validates that :id (and any other named param) is a syntactically
// valid MongoDB ObjectId before it ever reaches a controller/DB query.
const validateObjectId = (paramName = "id") => (req, res, next) => {
  const value = req.params[paramName];

  if (!mongoose.Types.ObjectId.isValid(value)) {
    return next(new ApiError(400, `Invalid ${paramName}`));
  }

  next();
};

module.exports = { validateObjectId };
