const mongoose = require("mongoose");

const pickupRequestSchema = new mongoose.Schema({
  riderId: {type: mongoose.Schema.Types.ObjectId, ref: "Rider"},
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  status: {
    type: String,
    enum: ["pending", "in-progress", "completed", "cancelled"],
    default: "pending",
  },
  items: [{ type: mongoose.Schema.Types.ObjectId, ref: "WasteItem" }], // Reference instead of embedding
  scheduledDate: { type: String },
  scheduledTimeSlot: { type: String },
  address: { type: String, required: true },
  notes: { type: String },
  photos: [{ type: String }],
  type: {
    type: String,
    enum: ["pickup", "purchase"],
    default: "pickup",
  },
  createdAt: { type: String, default: () => new Date().toISOString() },
});

module.exports = mongoose.model("PickupRequest", pickupRequestSchema);
