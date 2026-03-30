const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./Models/User");

mongoose.connect(process.env.MONGO_URI).then(async () => {
  try {
    const existing = await User.findOne({ email: "admin@gmail.com" });

    if (existing) {
      console.log("Admin already exists");
      process.exit();
    }

    const hashedPassword = await bcrypt.hash("123456", 10);

    await User.create({
      name: "Admin",
      email: "admin@gmail.com",
      age: 35,
      password: hashedPassword,
      role: "admin",
    });

    console.log("✅ Admin Created Successfully");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
});