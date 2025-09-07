const dotenv = require("dotenv");
const cloudinary = require("cloudinary");

// Load environment variables (works locally and on Vercel when envs are configured)
dotenv.config({ path: "config/config.env" });

// Initialize Cloudinary (safe on serverless cold starts)
cloudinary.v2.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.CLOUDINARY_KEY,
  api_secret: process.env.CLOUDINARY_SECRET,
});

// Ensure DB connection on cold start
const connectDB = require("../config/db");
connectDB();

// Import the Express app (already sets up routes and middleware)
const app = require("../app");

// Add a root route handler to prevent 404 on the root URL
app.get("/", (req, res) => {
  res.status(200).json({ message: "Flatmate API is running" });
});

// Export the Express app as the serverless handler for Vercel
module.exports = app;


