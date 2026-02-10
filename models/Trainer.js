const mongoose = require("mongoose");

const trainerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    specialization: { type: String, required: true, trim: true }, // например: "CrossFit", "Yoga"
    phone: { type: String, default: "" },
    email: { type: String, default: "" },
    experienceYears: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trainer", trainerSchema);
