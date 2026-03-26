const mongoose = require("mongoose");

const Application = mongoose.model(
  "Application",
  new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    internship: { type: mongoose.Schema.Types.ObjectId, ref: "Internship" },
    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Selected", "Rejected", "In-Process", "Completed"],
      default: "Applied"
    },
    remarks: String,
    offerLetterUrl: String,
    approvalFromFaculty: { type: Boolean, default: false },
    approvalFromAdmin: { type: Boolean, default: false }
  }, { timestamps: true })
);

module.exports = Application;
