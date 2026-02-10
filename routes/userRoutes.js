const express = require("express");
const router = express.Router();
const { getUserProfile, updateMembership } = require("../controllers/userController");
const { protect } = require("../middleware/authMiddleware");
const { getMe } = require("../controllers/userController"); 

router.get("/profile", protect, getUserProfile);
router.put("/membership", protect, updateMembership);
router.get("/me", protect, getMe);
module.exports = router;
