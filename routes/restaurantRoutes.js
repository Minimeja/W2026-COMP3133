const express = require('express');
const router = express.Router();
const Restaurant = require('../models/Restaurant');

// Route 4: Get all restaurants (all columns)
// GET http://localhost:3000/restaurants
router.get('/restaurants', async (req, res) => {
    try {
        const { sortBy } = req.query;
        
        // If sortBy parameter exists, handle Route 6
        if (sortBy) {
            const sortOrder = sortBy.toUpperCase() === 'DESC' ? -1 : 1;
            
            const restaurants = await Restaurant.find({})
                .select('_id cuisine name city restaurant_id')
                .sort({ restaurant_id: sortOrder });
            
            return res.status(200).json(restaurants);
        }
        
        // Default: Return all restaurants with all columns
        const restaurants = await Restaurant.find({});
        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error retrieving restaurants', 
            error: error.message 
        });
    }
});

// Route 5: Get restaurants by cuisine
// GET http://localhost:3000/restaurants/cuisine/Japanese
// GET http://localhost:3000/restaurants/cuisine/Bakery
// GET http://localhost:3000/restaurants/cuisine/Italian
router.get('/restaurants/cuisine/:cuisine', async (req, res) => {
    try {
        const { cuisine } = req.params;
        
        const restaurants = await Restaurant.find({ 
            cuisine: cuisine 
        });
        
        if (restaurants.length === 0) {
            return res.status(404).json({ 
                message: `No restaurants found with cuisine: ${cuisine}` 
            });
        }
        
        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error retrieving restaurants by cuisine', 
            error: error.message 
        });
    }
});

// Route 7: Get Delicatessen restaurants not in Brooklyn
// GET http://localhost:3000/restaurants/Delicatessen
router.get('/restaurants/:cuisine', async (req, res) => {
    try {
        const { cuisine } = req.params;
        
        // For Delicatessen: cuisine = 'Delicatessen' AND city != 'Brooklyn'
        const restaurants = await Restaurant.find({
            cuisine: cuisine,
            city: { $ne: 'Brooklyn' }
        })
        .select('cuisine name city -_id')  // Include cuisine, name, city; exclude _id
        .sort({ name: 1 });  // Sort by name in ascending order
        
        if (restaurants.length === 0) {
            return res.status(404).json({ 
                message: `No ${cuisine} restaurants found outside Brooklyn` 
            });
        }
        
        res.status(200).json(restaurants);
    } catch (error) {
        res.status(500).json({ 
            message: 'Error retrieving restaurants', 
            error: error.message 
        });
    }
});

module.exports = router;
