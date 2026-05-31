const express = require("express");
const { createPurchase } = require("../controllers/purchaseController");

const router = express.Router();

// POST /api/purchase
router.post("/", createPurchase);

module.exports = router;
