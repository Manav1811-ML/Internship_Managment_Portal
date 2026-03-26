const mongoose = require("mongoose");

const Internship = mongoose.model(
  "Internship",
  new mongoose.Schema({
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    title: String,
    description: String,
    stipend: String,
    location: String,
    duration: String,
    deadline: Date,
    skills: [String],
    category: String,
    status: { type: String, enum: ["Open", "Closed"], default: "Open" }
  }, { timestamps: true })
);

module.exports = Internship;
