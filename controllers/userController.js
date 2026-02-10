const User = require("../models/User");

exports.getUserProfile = async (req, res) => {
  const user = await User.findById(req.user.id).populate("membership");
  res.json(user);
};

exports.updateMembership = async (req, res) => {
  try {
    const { membershipId } = req.body

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { membership: membershipId },   // ← заменяем план
      { new: true }                   // ← вернуть обновлённого юзера
    ).populate("membership")

    res.json({
      message: "Membership updated",
      membership: user.membership
    })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
}

exports.getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("membership");
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
