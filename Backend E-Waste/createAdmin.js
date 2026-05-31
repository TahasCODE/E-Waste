// createAdmin.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/user'); // Assuming the User model is in the models folder
const connectDB = require('./config/db'); // Assuming the DB connection logic is in 'config/db.js'

// MongoDB URI and Admin Credentials
const adminName = 'Admin';
const adminEmail = 'admin@gmail.com';
const adminPassword = 'admin123!'; // Use a secure password

const createAdminUser = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user already exists');
      return;
    }

    // Hash the admin password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Create a new admin user
    const adminUser = new User({
      name: adminName,  // Adding name field
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',  // Assuming role is used for admin rights
    });

    // Save the admin user to the database
    await adminUser.save();

    console.log('Admin user created successfully');
    mongoose.connection.close(); // Close the connection
  } catch (error) {
    console.error('Error creating admin user:', error);
  }
};

// Run the script
createAdminUser();
