const express = require("express");
const router = express.Router();

const {
  getTrainers,
  createTrainer,
  getTrainerById,
  updateTrainer,
  deleteTrainer,
} = require("../controllers/trainerController");

router.get("/", getTrainers);
router.post("/", createTrainer);

router.get("/:id", getTrainerById);
router.put("/:id", updateTrainer);
router.delete("/:id", deleteTrainer);

module.exports = router;
