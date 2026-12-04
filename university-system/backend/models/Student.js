const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, min: 1 },
    code: { type: String, trim: true, sparse: true },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Student", studentSchema);
