const mongoose = require("mongoose");

const internSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      minlength: [3, "Name must contain at least three characters"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    technology: {
      type: String,
      required: [true, "Technology is required"],
      trim: true,
    },
    status: {
      type: String,
      enum: {
        values: ["Active", "Inactive", "Completed"],
        message:
          "Status must be one of: Active, Inactive, Completed",
      },
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Intern", internSchema);
