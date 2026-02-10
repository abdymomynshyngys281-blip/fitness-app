const Booking = require("../models/Booking");
const Class = require("../models/Class");

exports.createBooking = async (req, res) => {
  try {
    const classId = req.body.classId || req.body.class;

    if (!classId) {
      return res.status(400).json({ message: "Class ID is required" });
    }

    const booking = await Booking.create({
      user: req.user.id,
      class: classId
    });

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};



// Получить мои бронирования
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate({
        path: "class",
        populate: { path: "trainer" },
      });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
