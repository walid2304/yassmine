const express = require('express');
const router = express.Router();
const favoritesController = require('./favorites.controller');

router.post('/', favoritesController.addFavorite);

router.delete('/:placeId', favoritesController.removeFavorite);

router.get('/', favoritesController.getUserFavorites);

router.get('/:placeId', favoritesController.isFavorite);

module.exports = router;
