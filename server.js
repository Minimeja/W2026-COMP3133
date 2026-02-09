const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_db';

mongoose.connect(MONGODB_URI)
    .then(() => {
        console.log(' Successfully connected to MongoDB');
        console.log(` Database: ${mongoose.connection.name}`);
    })
    .catch((error) => {
        console.error(' MongoDB connection error:', error);
        process.exit(1);
    });

// Routes
const restaurantRoutes = require('./routes/restaurantRoutes');
app.use('/', restaurantRoutes);

// Root route
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Restaurant Database API',
        endpoints: {
            'GET /restaurants': 'Get all restaurants',
            'GET /restaurants?sortBy=ASC': 'Get restaurants sorted by restaurant_id (Ascending)',
            'GET /restaurants?sortBy=DESC': 'Get restaurants sorted by restaurant_id (Descending)',
            'GET /restaurants/cuisine/:cuisine': 'Get restaurants by cuisine (e.g., Japanese, Bakery, Italian)',
            'GET /restaurants/Delicatessen': 'Get Delicatessen restaurants not in Brooklyn'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        message: 'Route not found',
        requestedUrl: req.originalUrl
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        message: 'Something went wrong!',
        error: err.message
    });
});

// Start server
app.listen(PORT, () => {
    console.log(` Server is running on http://localhost:${PORT}`);
});

module.exports = app;