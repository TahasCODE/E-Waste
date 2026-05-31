// backend/models/Seminar.js
const mongoose = require('mongoose');

const seminarSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  speaker: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  platform: { type: String, required: true },
  link: { type: String, required: true },
  image: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Seminar', seminarSchema);
