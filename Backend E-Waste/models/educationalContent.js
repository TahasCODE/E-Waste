const mongoose = require('mongoose');

const educationalContentSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  content: { type: String },
  imageUrl: { type: String },
  category: {
    type: String,
    enum: ['impact', 'recycling', 'disposal', 'conservation'],
    required: true
  },
  createdAt: { type: String, default: () => new Date().toISOString() }
});

module.exports = mongoose.model('EducationalContent', educationalContentSchema);
