require('dotenv').config(); // should be at the top of server.js

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const connectDB = require('./config/db');



const app = express();

// Middleware
app.use(cors());
app.use(express.json());
// Connect to DB
connectDB();

// Routes
const authRoutes = require('./api/auth');
const seminarRoutes = require('./api/seminar');
const wasteRoutes = require('./api/waste');
const riderRoutes = require('./api/riderRoutes');
const classifyImageRoute = require('./api/classifyImage');
const pickUpRequest = require('./api/pickupRoutes');
const purchaseRoutes = require('./api/purchaseRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/seminars', seminarRoutes); // ✅ Must match!
app.use('/api/waste', wasteRoutes); // 👈 API route
app.use('/api/riders', riderRoutes);
app.use('/api', classifyImageRoute);
app.use("/api/purchase", purchaseRoutes);
app.use('/api', pickUpRequest);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
