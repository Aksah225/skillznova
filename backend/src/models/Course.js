const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true
    },
    slug: {
      type: String,
      required: true,
      unique: true
    },
    description: {
      type: String,
      required: true
    },
    content: {
      type: String,
      default: ""
    },
    category: {
      type: String,
      enum: ["html", "css", "javascript", "react", "nodejs", "databases"],
      required: true
    },
    level: {
      type: String,
      enum: ["beginner", "intermediate", "advanced"],
      default: "beginner"
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    students: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    }],
    lessons: [{
      title: String,
      content: String,
      order: Number
    }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Course", courseSchema);