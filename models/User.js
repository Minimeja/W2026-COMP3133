const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, "Username is required"],
      minlength: [4, "Username must be at least 4 characters"],
      maxlength: [100, "Username must be at most 100 characters"],
      trim: true
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"]
    },

    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
      match: [/^[A-Za-z ]+$/, "City must contain only alphabets and spaces"]
    },

    website: {
      type: String,
      required: [true, "Website is required"],
      trim: true,
      match: [/^https?:\/\/.+/, "Website must start with http or https"]
    },

    zipcode: {
      type: String,
      required: [true, "Zipcode is required"],
      match: [/^\d{5}-\d{4}$/, "Zipcode must be in format 12345-1234"]
    },

    phone: {
      type: String,
      required: [true, "Phone is required"],
      match: [/^\d-\d{3}-\d{3}-\d{4}$/, "Phone must be in format 1-123-123-1234"]
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
