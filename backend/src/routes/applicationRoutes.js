const express = require("express");
const router = express.Router();
const applicationController = require("../controllers/applicationController");

// Public routes
router.post("/submit", applicationController.submitApplication);
router.get("/email/:email", applicationController.getApplicationsByEmail);

// Admin routes (protected)
router.get("/", applicationController.getAllApplications);
router.get("/internship/:internshipId", applicationController.getApplicationsByInternship);
router.put("/:id", applicationController.updateApplicationStatus);
router.delete("/:id", applicationController.deleteApplication);

module.exports = router;