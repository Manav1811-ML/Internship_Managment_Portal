const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const db = require("./app/models");
const dbConfig = require("./app/config/db.config");

const User = db.user;
const Role = db.role;

console.log("Connecting to MongoDB...");
mongoose.connect(process.env.MONGODB_URI || dbConfig.url)
  .then(async () => {
    console.log("Connected. Creating Admin...");

    const adminRole = await Role.findOne({ name: "admin" });
    if (!adminRole) {
      console.log("Error: 'admin' role not found. Make sure the server has run at least once to initialize roles.");
      process.exit();
    }

    const username = "admin";
    const email = "admin@charusat.ac.in";
    const password = "adminpassword";

    const existingAdmin = await User.findOne({ username });
    if (existingAdmin) {
      console.log("Admin user already exists.");
      process.exit();
    }

    const user = new User({
      username: username,
      email: email,
      password: bcrypt.hashSync(password, 8),
      roles: [adminRole._id]
    });

    await user.save();
    console.log(`\n✅ ROOT ADMIN CREATED SUCCESSFULLY:`);
    console.log(`Username: ${username}`);
    console.log(`Password: ${password}`);
    console.log(`\nYou can now login at http://localhost:8080`);
    process.exit();
  })
  .catch(err => {
    console.error("Connection error", err);
    process.exit();
  });
