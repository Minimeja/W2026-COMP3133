const express = require("express");
const User = require("../models/User");

const router = express.Router();

router.post("/users", async (req, res) => {
  try {
    const createdUser = await User.create(req.body);

    return res.status(201).json({
      message: "User created successfully",
      data: createdUser
    });
  } catch (err) {
    // Duplicate email (unique)
    if (err.code === 11000) {
      return res.status(400).json({
        message: "Validation failed",
        errors: { email: "Email must be unique" }
      });
    }

    // Mongoose validation errors
    if (err.name === "ValidationError") {
      const errors = {};
      for (const key of Object.keys(err.errors)) {
        errors[key] = err.errors[key].message;
      }

      return res.status(400).json({
        message: "Validation failed",
        errors
      });
    }

    return res.status(500).json({
      message: "Server error",
      error: err.message
    });
  }
});

module.exports = router;
