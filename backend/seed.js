require("dotenv").config();
const mongoose = require("mongoose");
const Internship = require("./src/models/Internship");

const MONGODB_URL = process.env.MONGODB_URL || "mongodb://localhost:27017/infobharat";

const internships = [
  {
    title: "Web Development Internship",
    slug: "web-dev",
    duration: "2 months",
    description: "Learn fullstack web development with React, Node.js and MongoDB",
    company: "Tech Startup Inc",
    stipend: "₹15,000/month",
    requirements: "Basic knowledge of HTML, CSS, JavaScript"
  },
  {
    title: "AI & ML Internship",
    slug: "ai-ml",
    duration: "3 months",
    description: "Learn AI and Machine Learning concepts with Python and TensorFlow",
    company: "AI Solutions Ltd",
    stipend: "₹20,000/month",
    requirements: "Knowledge of Python and Mathematics"
  },
  {
    title: "Data Science Internship",
    slug: "data-science",
    duration: "2 months",
    description: "Learn data analysis and visualization with Python and Tableau",
    company: "Data Analytics Corp",
    stipend: "₹18,000/month",
    requirements: "Basic statistics and Python knowledge"
  },
  {
    title: "Mobile App Development Internship",
    slug: "mobile-dev",
    duration: "2 months",
    description: "Build mobile applications using React Native and Flutter",
    company: "Mobile Innovations",
    stipend: "₹16,000/month",
    requirements: "JavaScript or Java knowledge"
  },
  {
    title: "Cloud & DevOps Internship",
    slug: "cloud-devops",
    duration: "3 months",
    description: "Learn cloud technologies with AWS and Docker containerization",
    company: "Cloud Systems",
    stipend: "₹22,000/month",
    requirements: "Basic Linux and Server administration knowledge"
  }
];

async function seedDatabase() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGODB_URL);
    console.log("Connected to MongoDB");

    // Clear existing internships
    await Internship.deleteMany({});
    console.log("Cleared existing internships");

    // Insert new internships
    const result = await Internship.insertMany(internships);
    console.log(`✓ Successfully seeded ${result.length} internships`);
    console.log("Internships added:");
    result.forEach((int) => {
      console.log(`  - ${int.title} (${int.slug})`);
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
