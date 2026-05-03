const express = require("express");
const router = express.Router();
const { createChurch } = require("../controllers/church.controller.js");

router.post("/addchurches", createChurch.addChurch);
router.get("/getchurches", createChurch.getAllChurches);

module.exports = router;