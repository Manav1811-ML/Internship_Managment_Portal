const mongoose = require("mongoose");

const NOCRequest = mongoose.model(
  "NOCRequest",
  new mongoose.Schema({
    internship: { type: mongoose.Schema.Types.ObjectId, ref: "InternshipRequest" },
    student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
    status: { 
      type: String, 
      enum: ["Pending", "Approved", "Rejected"], 
      default: "Pending" 
    },
    nocPdfPath: String,
    issuedAt: Date
  }, { timestamps: true })
);

module.exports = NOCRequest;
