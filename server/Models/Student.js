const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  course: String,
  subjects: [
    {
      name: {
        type: String,
        required: true,
      },
      marks: {
        type: Number,
        default: null,
      },
    },
  ],
  result: {
    totalMarks: {
      type: Number,
      default: null,
    },
    grade: {
      type: String,
      enum: ["A", "B", "C", "D", "F", null],
      default: null,
    },
    comments: {
      type: String,
      default: "",
    },
    resultDate: {
      type: Date,
      default: null,
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Student", studentSchema);