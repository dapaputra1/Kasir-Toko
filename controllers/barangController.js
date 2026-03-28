const express = require("express");
const router = express.Router();

const barangController = require("../controllers/barangController");

// TEST SCAN
router.post("/scan", barangController.scanBarcode);

// TEST GET
router.get("/", barangController.getBarang);

module.exports = router;