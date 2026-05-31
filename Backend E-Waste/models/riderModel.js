const mongoose = require('mongoose');

const riderSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    password: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    vehicleType: { type: String, required: true },
    licenseNumber: { type: String, required: true },
    profileImage: { type: String, required: true },  // Should be a string
    idProof: { type: String, required: true },  // Should be a string
    status: {
      type: String,
      enum: ["online", "offline"],
      default: "offline",
    },
  });
  

const Rider = mongoose.model('Rider', riderSchema);

module.exports = Rider;
