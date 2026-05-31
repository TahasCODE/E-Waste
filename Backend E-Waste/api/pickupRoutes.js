const express = require('express');
const router = express.Router();
const PickupRequest = require('../models/pickUpRequest');
const {
  createPickupRequest,
  getAllPickups,
  deletePickupRequest,
  acceptPickup,
  completePickup
} = require('../controllers/pickupController');

// Create a pickup request
router.post('/pickup', createPickupRequest);

// Get all pickups
router.get('/pickups', getAllPickups);

// Accept a pickup request
router.put('/:id/accept', acceptPickup);

// Complete a pickup
router.put('/:id/complete', completePickup);

// Delete a pickup request (by requestId param)
router.delete('/:requestId', deletePickupRequest);

module.exports = router;
