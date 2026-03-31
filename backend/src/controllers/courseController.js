const Course = require("../models/Course");
const User = require("../models/User");

// Get all courses
exports.getCourses = async (req, res) => {
  try {
    const courses = await Course.find().populate("instructor", "name email");
    res.status(200).json(courses);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get course by slug
exports.getCourseBySlug = async (req, res) => {
  try {
    const course = await Course.findOne({ slug: req.params.slug })
      .populate("instructor", "name email")
      .populate("students", "name email");
    
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    
    res.status(200).json(course);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Create course (admin only)
exports.createCourse = async (req, res) => {
  try {
    const { title, slug, description, category, level, content, lessons } = req.body;
    
    if (!title || !slug || !description || !category) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const existing = await Course.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: "Course with this slug already exists" });
    }

    const course = new Course({
      title,
      slug,
      description,
      content,
      category,
      level,
      lessons,
      instructor: req.userId
    });

    await course.save();
    res.status(201).json({ message: "Course created successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update course
exports.updateCourse = async (req, res) => {
  try {
    const { title, slug, description, category, level, content, lessons } = req.body;
    
    let course = await Course.findByIdAndUpdate(
      req.params.id,
      { title, slug, description, category, level, content, lessons },
      { new: true, runValidators: true }
    );

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course updated successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete course
exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);

    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    res.status(200).json({ message: "Course deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Enroll student in course
exports.enrollCourse = async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);
    
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    if (course.students.includes(req.userId)) {
      return res.status(400).json({ message: "Already enrolled in this course" });
    }

    course.students.push(req.userId);
    await course.save();

    res.status(200).json({ message: "Enrolled successfully", course });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};