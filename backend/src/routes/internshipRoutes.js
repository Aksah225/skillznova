const express = require("express");
const internshipController = require("../controllers/internshipController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", internshipController.getInternships);
router.get("/:slug", internshipController.getInternshipBySlug);

// Protected routes (admin only)
router.post("/", authMiddleware, internshipController.addInternship);
router.put("/:id", authMiddleware, internshipController.updateInternship);
router.delete("/:id", authMiddleware, internshipController.deleteInternship);

module.exports = router;