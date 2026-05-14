const catalogService = require("./catalog.service");

exports.createPlace = async (req, res) => {
  try {
    const place = await catalogService.createPlace(req.body);

    res.status(201).json(place);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

exports.getAllPlaces = async (req, res) => {
  try {
    const places = await catalogService.getAllPlaces();

    res.json(places);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};