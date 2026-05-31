const mongoose = require('mongoose');

const recyclingCenterSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: true },
  coordinates: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true }
  },
  acceptedItems: [{
    type: String,
    enum: ['electronics', 'batteries', 'appliances', 'computers', 'mobile_devices', 'peripherals', 'others']
  }],
  operatingHours: [{
    day: { type: String },
    hours: { type: String }
  }]
}, { timestamps: true });

module.exports = mongoose.model('RecyclingCenter', recyclingCenterSchema);
