const mongoose = require("mongoose");

const Student = mongoose.model(
  "Student",
  new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    studentId: String,
    branch: String,
    semester: Number,
    cgpa: Number,
    resumeUrl: String,
    skills: [String],
    bio: String
  })
);

module.exports = Student;
