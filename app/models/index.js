const mongoose = require('mongoose');

mongoose.Promise = global.Promise;

const db = {};

db.mongoose = mongoose;

db.user = require("./user.model");
db.role = require("./role.model");
db.student = require("./student.model");
db.company = require("./company.model");
db.internship = require("./internship.model");
db.application = require("./application.model");

db.ROLES = ["admin", "student", "company", "coordinator"];

module.exports = db;
