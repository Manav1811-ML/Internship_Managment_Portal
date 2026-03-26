const mongoose = require("mongoose");

const Company = mongoose.model(
  "Company",
  new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    companyName: String,
    website: String,
    industry: String,
    contactPerson: String,
    location: String,
    about: String
  })
);

module.exports = Company;
