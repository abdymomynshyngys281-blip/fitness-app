const express = require("express");
const router = express.Router();

const {
  getClasses,
  createClass,
  getClassById,
  updateClass,
  deleteClass
} = require("../controllers/classController");

router.get("/", getClasses);
router.post("/", createClass);

router.get("/:id", getClassById);
router.put("/:id", updateClass);
router.delete("/:id", deleteClass);

module.exports = router;
