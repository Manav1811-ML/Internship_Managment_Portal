const mongoose = require("mongoose");

const CompletionRecord = mongoose.model(
  "CompletionRecord",
  new mongoose.Schema({
    internship: { type: mongoose.Schema.Types.ObjectId, ref: "InternshipRequest" },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    certificatePath: String,
    status: { 
      type: String, 
      enum: ["Pending", "Verified", "Completed"], 
      default: "Pending" 
    },
    verifiedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    remarks: String
  }, { timestamps: true })
);

module.exports = CompletionRecord;
