const mongoose = require("mongoose");

const WasteItemSchema = new mongoose.Schema(
  {
    // KEEP this:
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    itemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "WasteItem",
      required: false,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    condition: { type: String, required: true },
    images: [String],
    price: { type: String },
    weight: { type: String },
    address: { type: String, required: true },
    location: {
      address: String,
      coordinates: {
        lat: Number,
        lng: Number,
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("WasteItem", WasteItemSchema);
