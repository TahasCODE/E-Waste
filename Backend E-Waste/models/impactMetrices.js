const mongoose = require('mongoose');

const impactMetricsSchema = new mongoose.Schema({
  totalItemsRecycled: { type: Number, default: 0 },
  co2Saved: { type: Number, default: 0 },
  waterSaved: { type: Number, default: 0 },
  energySaved: { type: Number, default: 0 },
  treesEquivalent: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('ImpactMetrics', impactMetricsSchema);
