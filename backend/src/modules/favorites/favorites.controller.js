// Favorites Controller
const favoritesModel = require('./favorites.model');

exports.addFavorite = async (req, res) => {
  try {
    const { placeId } = req.body;
    const userId = req.user?.id || 1;

    const favorite = await favoritesModel.addFavorite(userId, placeId);
    res.status(201).json(favorite);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.removeFavorite = async (req, res) => {
  try {
    const { placeId } = req.params;
    const userId = req.user?.id || 1;

    const result = await favoritesModel.removeFavorite(userId, placeId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserFavorites = async (req, res) => {
  try {
    const userId = req.user?.id || 1;
    const favorites = await favoritesModel.getUserFavorites(userId);
    res.json(favorites);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.isFavorite = async (req, res) => {
  try {
    const { placeId } = req.params;
    const userId = req.user?.id || 1;

    const result = await favoritesModel.isFavorite(userId, placeId);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
