const Purchase = require("../models/purchase");
const PickupRequest = require("../models/pickUpRequest");

const createPurchase = async (req, res) => {
  try {
    const { userId, itemId, address, scheduledDate, scheduledTimeSlot, notes } = req.body;

    if (!userId || !itemId || !address || !scheduledDate || !scheduledTimeSlot) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const purchase = new Purchase({
      userId,
      itemId,
      address,
      scheduledDate,
      scheduledTimeSlot,
      notes,
    });

    await purchase.save();

    // Also create a PickupRequest so the rider dashboard shows this delivery
    const pickup = new PickupRequest({
      userId,
      items: [itemId],
      address,
      scheduledDate,
      scheduledTimeSlot,
      notes: notes || "",
      status: "pending",
      riderId: null,
      type: "purchase", // distinguishes purchase deliveries from recycling pickups
    });

    await pickup.save();

    return res.status(200).json({ message: "Purchase request created successfully", purchase });
  } catch (error) {
    console.error("Error creating purchase:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getpurchasedItemId = async (req, res) => {
  try {
    const { itemId } = req.params;

    if (!itemId) {
      return res.status(400).json({ message: "User ID is required" });
    }

    const purchases = await Purchase.find({ itemId }).populate("itemId");
    return res.status(200).json(purchases);
  } catch (error) {
    console.error("Error fetching purchases:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { createPurchase, getpurchasedItemId };
