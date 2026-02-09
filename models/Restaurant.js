const mongoose = require('mongoose');

// Define the Restaurant Schema
const restaurantSchema = new mongoose.Schema({
    address: {
        building: String,
        coord: [Number],
        street: String,
        zipcode: String
    },
    borough: String,
    cuisine: String,
    grades: [{
        date: Date,
        grade: String,
        score: Number
    }],
    name: String,
    restaurant_id: String,
    city: String
}, {
    timestamps: true
});

// Create and export the model
const Restaurant = mongoose.model('Restaurant', restaurantSchema);

module.exports = Restaurant;
