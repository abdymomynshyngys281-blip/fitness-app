const Class = require("../models/Class");

// GET все занятия
exports.getClasses = async (req, res, next) => {
  try {
    const classes = await Class.find().populate("trainer");
    res.json(classes);
  } catch (err) {
    next(err);
  }
};

// POST создать занятие
exports.createClass = async (req, res, next) => {
  try {
    const newClass = await Class.create(req.body);
    res.status(201).json(newClass);
  } catch (err) {
    next(err);
  }
};

// GET одно занятие
exports.getClassById = async (req, res, next) => {
  try {
    const cls = await Class.findById(req.params.id).populate("trainer");
    if (!cls) return res.status(404).json({ message: "Class not found" });
    res.json(cls);
  } catch (err) {
    next(err);
  }
};

// PUT обновить
exports.updateClass = async (req, res, next) => {
  try {
    const updated = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Class not found" });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE удалить
exports.deleteClass = async (req, res, next) => {
  try {
    const deleted = await Class.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Class not found" });
    res.json({ message: "Class deleted" });
  } catch (err) {
    next(err);
  }
};
