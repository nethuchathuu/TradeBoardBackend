const mongoose = require("mongoose");

const jobRequestSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, "Title is required"],
    trim: true,
    maxlength: [150, "Title cannot exceed 150 characters"],
  },
  description: {
    type: String,
    required: [true, "Description is required"],
    trim: true,
    maxlength: [2000, "Description cannot exceed 2000 characters"],
  },
  category: {
    type: String,
    enum: {
      values: ["Plumbing", "Electrical", "Painting", "Joinery", "General"],
      message: "{VALUE} is not a valid category",
    },
    default: "General",
  },
  location: {
    type: String,
    trim: true,
    default: "",
  },
  contactName: {
    type: String,
    trim: true,
    default: "",
  },
  contactNumber: {
    type: String,
    trim: true,
    default: "",
  },
  contactEmail: {
    type: String,
    trim: true,
    lowercase: true,
    validate: {
      validator: function (v) {
        if (!v) return true; // allow empty
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      },
      message: "Please provide a valid email address",
    },
    default: "",
  },
  status: {
    type: String,
    enum: {
      values: ["Open", "In Progress", "Closed"],
      message: "{VALUE} is not a valid status",
    },
    default: "Open",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "User",
  },
});

// Create text index for keyword search (bonus)
jobRequestSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("JobRequest", jobRequestSchema, "jobRequests");
