const express = require('express');
const router = express.Router();
const favoritesController = require('./favorites.controller');

// Add favorite
router.post('/', favoritesController.addFavorite);

// Remove favorite
router.delete('/:placeId', favoritesController.removeFavorite);

// Get user favorites
router.get('/', favoritesController.getUserFavorites);

// Check if favorite
router.get('/:placeId', favoritesController.isFavorite);

module.exports = router;
