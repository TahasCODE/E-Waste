const PickupRequest = require("../models/pickUpRequest");
const WasteItem = require("../models/wasteItem");

// Create a new pickup request
exports.createPickupRequest = async (req, res) => {
  try {
    const { userId, itemId, address, scheduledDate, scheduledTimeSlot, notes, photos } =
      req.body;

    // Block owner from recycling/picking up their own item
    if (itemId) {
      const wasteItem = await WasteItem.findById(itemId);
      if (wasteItem && wasteItem.user.toString() === userId.toString()) {
        return res.status(403).json({ error: "You cannot schedule a pickup for your own item." });
      }
    }

    const newPickup = new PickupRequest({
      userId,
      items: itemId ? [itemId] : [],
      address,
      scheduledDate,
      scheduledTimeSlot,
      notes,
      photos: Array.isArray(photos) ? photos : [],
      status: "pending",
      riderId: null,
    });

    await newPickup.save();

    res.status(201).json(newPickup);
  } catch (error) {
    console.error("Error creating pickup:", error);
    res.status(500).json({ error: "Server error creating pickup" });
  }
};

// Get all pickup requests for admin or supervisors
exports.getAllPickupRequests = async (req, res) => {
  try {
    const pickups = await PickupRequest.find()
      .populate("items") // Fix: was "itemId", correct field is "items"
      .sort({ createdAt: -1 });

    res.status(200).json(pickups);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch pickups", error });
  }
};

exports.getAllPickups = async (req, res) => {
  try {
    const pickups = await PickupRequest.find()
      .populate("items")
      .exec();

    res.json(pickups);
  } catch (error) {
    console.error("Error fetching pickups:", error);
    res.status(500).json({ error: "Error fetching pickups" });
  }
};

// Accept a pickup (assign riderId & change status)
exports.acceptPickup = async (req, res) => {
  const { id } = req.params;
  const { riderId } = req.body;

  try {
    const pickup = await PickupRequest.findById(id);

    if (!pickup) return res.status(404).json({ message: "Pickup not found" });
    if (pickup.status !== "pending")
      return res.status(400).json({ message: "Pickup already accepted" });

    pickup.status = "in-progress";
    pickup.riderId = riderId;
    await pickup.save();

    res.json(pickup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.completePickup = async (req, res) => {
  const { riderId } = req.body;
  const { id } = req.params;

  try {
    const pickup = await PickupRequest.findById(id);

    if (!pickup) return res.status(404).json({ message: "Pickup not found" });
    if (pickup.status !== "pending" && pickup.status !== "in-progress") {
      return res
        .status(400)
        .json({ message: "Pickup cannot be completed yet" });
    }

    pickup.status = "completed";
    pickup.riderId = riderId;
    pickup.completedAt = new Date();
    console.log("Updating pickup:", pickup);
    await pickup.save();

    res.json(pickup);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Delete a pickup request
exports.deletePickupRequest = async (req, res) => {
  try {
    const { requestId } = req.params;

    const deleted = await PickupRequest.findByIdAndDelete(requestId);

    if (!deleted)
      return res.status(404).json({ error: "Pickup request not found" });

    res.status(200).json({ message: "Pickup request deleted" });
  } catch (error) {
    console.error("Delete pickup request error:", error);
    res.status(500).json({ error: "Failed to delete pickup request" });
  }
};
