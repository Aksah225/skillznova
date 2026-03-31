const Internship = require("../models/Internship");

// Get all internships
exports.getInternships = async (req, res) => {
  try {
    const internships = await Internship.find();
    res.status(200).json(internships);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get internship by slug
exports.getInternshipBySlug = async (req, res) => {
  try {
    const internship = await Internship.findOne({ slug: req.params.slug });
    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }
    res.status(200).json(internship);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Add new internship
exports.addInternship = async (req, res) => {
  try {
    const { title, slug, duration, description, company, stipend, requirements } = req.body;
    if (!title || !slug || !duration || !description || !company || !stipend || !requirements) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existing = await Internship.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: "Internship with this slug already exists" });
    }

    const internship = new Internship({ 
      title, 
      slug, 
      duration, 
      description, 
      company, 
      stipend, 
      requirements 
    });
    await internship.save();

    res.status(201).json({ message: "Internship added successfully", internship });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update internship
exports.updateInternship = async (req, res) => {
  try {
    const { title, slug, duration, description, company, stipend, requirements } = req.body;
    let internship = await Internship.findByIdAndUpdate(
      req.params.id,
      { title, slug, duration, description, company, stipend, requirements },
      { new: true, runValidators: true }
    );

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.status(200).json({ message: "Internship updated successfully", internship });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Delete internship
exports.deleteInternship = async (req, res) => {
  try {
    const internship = await Internship.findByIdAndDelete(req.params.id);

    if (!internship) {
      return res.status(404).json({ message: "Internship not found" });
    }

    res.status(200).json({ message: "Internship deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};