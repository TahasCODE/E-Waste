const Rider = require("../models/riderModel"); // Assuming you have a Rider model
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const riderSignup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      address,
      vehicleType,
      licenseNumber,
      profileImage,
      idProof,
    } = req.body;

    // Validation (basic)
    if (
      !name ||
      !email ||
      !password ||
      !phone ||
      !address ||
      !vehicleType ||
      !licenseNumber
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if the rider already exists
    const riderExists = await Rider.findOne({ email });
    if (riderExists) {
      return res
        .status(400)
        .json({ message: "Rider already exists with this email" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new rider object
    const newRider = new Rider({
      name,
      email,
      password: hashedPassword,
      phone,
      address,
      vehicleType,
      licenseNumber,
      profileImage, // Cloudinary URL for profile image
      idProof, // Cloudinary URL for ID proof
    });

    // Save the rider to the database
    await newRider.save();

    // Generate JWT token
    const token = jwt.sign({ id: newRider._id }, "your_jwt_secret", {
      expiresIn: "1h",
    });

    // Send response
    res.status(201).json({
      message: "Rider signed up successfully",
      rider: newRider,
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Login
const riderLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res
        .status(400)
        .json({ message: "Please provide both email and password" });

    const user = await Rider.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: "Invalid credentials" });
    // ✅ Update status to online
    user.status = "online";
    await user.save();
    const token = jwt.sign(
      { id: user._id, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      token,
      rider: {
        _id: user._id,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all riders
const getRiders = async (req, res) => {
  try {
    // Fetch all riders from the database
    const riders = await Rider.find(); // You can add filters, pagination, etc. if needed

    if (!riders || riders.length === 0) {
      return res.status(404).json({ message: "No riders found" });
    }

    res.status(200).json(riders);
  } catch (error) {
    console.error("Error fetching riders:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// controllers/riderController.js
const logoutRider = async (req, res) => {
  const rider = await Rider.findById(req.user.id); // assuming protectRider sets req.user
  if (rider) {
    rider.status = "offline";
    await rider.save();
    res.json({ message: "Logged out successfully" });
  } else {
    res.status(404).json({ message: "Rider not found" });
  }
};

module.exports = { riderSignup, riderLogin, logoutRider, getRiders };
