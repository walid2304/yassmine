const router = require("express").Router();

const catalogController = require("./catalog.controller");

router.post("/", catalogController.createPlace);

router.get("/", catalogController.getAllPlaces);

module.exports = router;