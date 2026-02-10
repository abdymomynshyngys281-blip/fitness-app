const mongoose = require("mongoose");

const classSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },          // название занятия
    trainer: { type: mongoose.Schema.Types.ObjectId, ref: "Trainer", required: true },
    date: { type: Date, required: true },              // дата и время занятия
    duration: { type: Number, required: true },        // в минутах
    maxParticipants: { type: Number, default: 10 },
    description: { type: String, default: "" }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Class", classSchema);
