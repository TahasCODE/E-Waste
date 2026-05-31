const express = require("express");
const router = express.Router();
const WasteItem = require("../models/wasteItem");
const Purchase = require("../models/purchase");
const Pickup = require("../models/pickUpRequest");
const { verifyToken } = require("../middleware/auth");
const mongoose = require("mongoose");


// api/waste.js
router.post("/", async (req, res) => {
  console.log("POST /api/waste route hit"); // Log to confirm route hit
  try {
    const wasteItems = await WasteItem.create(req.body);
    console.log("Created WasteItem:", wasteItems); // Log the created item
    res
      .status(201)
      .json({ message: "Waste item created successfully", wasteItems });
  } catch (err) {
    console.error("Create WasteItem error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const wasteItem = await WasteItem.findById(req.params.id);
    console.log(wasteItem);

    if (!wasteItem) {
      return res.status(404).json({ message: "Waste item not found" });
    }
    res.json(wasteItem);
  } catch (error) {
    console.error("Error fetching waste items:", error);
    res.status(500).json({ message: "Failed to fetch waste items" });
  }
});

router.get("/", async (req, res) => {
  try {
    // Fetch purchased items
    const purchasedItems = await Purchase.find().select("itemId");
    const purchasedIds = purchasedItems
      .map(p => p.itemId?.toString())
      .filter(Boolean);

    // Fetch pickups and flatten all item IDs from the 'items' array
    const pickups = await Pickup.find().select("items");
    const pickedUpIds = pickups
      .flatMap(p => (Array.isArray(p.items) ? p.items.map(i => i.toString()) : []))
      .filter(Boolean);

    const excludedIds = [...new Set([...purchasedIds, ...pickedUpIds])];
    console.log("Excluded IDs:", excludedIds); // Log excluded IDs for debugging
    

    // Fetch waste items that are NOT purchased or picked up
    const wasteItems = await WasteItem.find({
      _id: { $nin: excludedIds }
    });

    res.json(wasteItems);
  } catch (error) {
    console.error("Error fetching waste items:", error);
    res.status(500).json({ message: "Failed to fetch waste items" });
  }
});


// DELETE request to remove a waste item
router.delete("/:id", verifyToken, async (req, res) => {
  try {
    const wasteItem = await WasteItem.findById(req.params.id);

    if (!wasteItem) {
      return res.status(404).json({ message: "Waste item not found" });
    }

    // Check if the logged-in user is the owner of the waste item
    if (wasteItem.user.toString() !== req.userId) {
      return res
        .status(403)
        .json({ message: "You can only delete your own waste items" });
    }

    // Delete the waste item
    await wasteItem.remove();
    res.status(200).json({ message: "Waste item deleted successfully" });
  } catch (error) {
    console.error("Error deleting waste item:", error);
    res.status(500).json({ message: "Failed to delete waste item" });
  }
});

router.get("/user/:userId", async (req, res) => {
  try {
    const userId = req.params.userId;
    console.log("Received userId (from frontend):", userId);

    // Convert the userId to ObjectId
    let objectIdUserId;
    try {
      objectIdUserId = new mongoose.Types.ObjectId(userId); // Cast string to ObjectId
      console.log("Converted ObjectId:", objectIdUserId);
    } catch (e) {
      console.error("Invalid ObjectId format:", userId);
      return res.status(400).json({ error: "Invalid ObjectId format" });
    }

    // Query WasteItem model for matching user
    const wasteItems = await WasteItem.find({ user: objectIdUserId });
    console.log("Fetched waste items:", wasteItems); // Log the fetched items

    if (wasteItems.length === 0) {
      console.log("No waste items found for this user.");
    }

    res.json(wasteItems); // Send the fetched waste items as response
  } catch (err) {
    console.error("Error in GET /user/:userId:", err);
    res.status(500).json({ error: err.message || "Server error" });
  }
});

module.exports = router;
