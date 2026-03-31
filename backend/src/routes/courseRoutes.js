const express = require("express");
const courseController = require("../controllers/courseController");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.get("/", courseController.getCourses);
router.get("/:slug", courseController.getCourseBySlug);

// Protected routes
router.post("/", authMiddleware, courseController.createCourse);
router.put("/:id", authMiddleware, courseController.updateCourse);
router.delete("/:id", authMiddleware, courseController.deleteCourse);
router.post("/:id/enroll", authMiddleware, courseController.enrollCourse);

module.exports = router;