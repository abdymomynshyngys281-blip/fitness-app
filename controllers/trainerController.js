const Trainer = require("../models/Trainer");

// GET /api/trainers
exports.getTrainers = async (req, res, next) => {
  try {
    const trainers = await Trainer.find().sort({ createdAt: -1 });
    res.json(trainers);
  } catch (err) {
    next(err);
  }
};

// POST /api/trainers
exports.createTrainer = async (req, res, next) => {
  try {
    const trainer = await Trainer.create(req.body);
    res.status(201).json(trainer);
  } catch (err) {
    next(err);
  }
};

// GET /api/trainers/:id
exports.getTrainerById = async (req, res, next) => {
  try {
    const trainer = await Trainer.findById(req.params.id);
    if (!trainer) return res.status(404).json({ message: "Trainer not found" });
    res.json(trainer);
  } catch (err) {
    next(err);
  }
};

// PUT /api/trainers/:id
exports.updateTrainer = async (req, res, next) => {
  try {
    const updated = await Trainer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ message: "Trainer not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/trainers/:id
exports.deleteTrainer = async (req, res, next) => {
  try {
    const deleted = await Trainer.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Trainer not found" });
    res.json({ message: "Trainer deleted" });
  } catch (err) {
    next(err);
  }
};
