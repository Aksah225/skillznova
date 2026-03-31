const Application = require("../models/Application");

// Submit internship application
exports.submitApplication = async (req, res) => {
  try {
    const { internshipId, internshipTitle, name, email, college, semester, contactNumber } = req.body;

    // Validation
    if (!internshipId || !internshipTitle || !name || !email || !college || !semester || !contactNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user already applied for this internship
    const existingApplication = await Application.findOne({
      email: email,
      internshipId: internshipId
    });

    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this internship" });
    }

    // Create new application
    const application = new Application({
      internshipId,
      internshipTitle,
      name,
      email,
      college,
      semester,
      contactNumber
    });

    await application.save();

    res.status(201).json({
      message: "You successfully applied!",
      application: application
    });

  } catch (error) {
    console.error("Application error:", error);
    res.status(500).json({ message: "Error submitting application", error: error.message });
  }
};

// Get all applications (Admin)
exports.getAllApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ appliedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications", error: error.message });
  }
};

// Get applications by internship
exports.getApplicationsByInternship = async (req, res) => {
  try {
    const { internshipId } = req.params;
    const applications = await Application.find({ internshipId }).sort({ appliedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications", error: error.message });
  }
};

// Get applications by email
exports.getApplicationsByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    const applications = await Application.find({ email }).sort({ appliedAt: -1 });
    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: "Error fetching applications", error: error.message });
  }
};

// Update application status (Admin)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["pending", "approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const application = await Application.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({ message: "Application status updated", application });
  } catch (error) {
    res.status(500).json({ message: "Error updating application", error: error.message });
  }
};

// Delete application
exports.deleteApplication = async (req, res) => {
  try {
    const { id } = req.params;
    const application = await Application.findByIdAndDelete(id);

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({ message: "Application deleted", application });
  } catch (error) {
    res.status(500).json({ message: "Error deleting application", error: error.message });
  }
};
