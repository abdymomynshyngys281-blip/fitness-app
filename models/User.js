const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  passwordHash: String,
  membership: { type: mongoose.Schema.Types.ObjectId, ref: "MembershipPlan" }
});

module.exports = mongoose.model("User", userSchema);
