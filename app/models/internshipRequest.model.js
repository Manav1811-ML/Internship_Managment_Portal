const mongoose = require("mongoose");

const InternshipRequest = mongoose.model(
  "InternshipRequest",
  new mongoose.Schema({
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    companyName: { type: String, required: true },
    companyAddress: String,
    mentorName: String,
    mentorEmail: String,
    duration: String,
    startDate: Date,
    endDate: Date,
    offerLetterPath: String,
    status: { 
      type: String, 
      enum: ["Pending", "Approved", "Rejected"], 
      default: "Pending" 
    },
    coordinatorRemarks: String
  }, { timestamps: true })
);

module.exports = InternshipRequest;
