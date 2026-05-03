const express = require("express");
const router = express.Router();
const { gawparivarController } = require("../controllers/Gawpariwar.controller.js");

router.post("/addgawparivar", gawparivarController.addGawparivar);
router.get("/getgawparivar", gawparivarController.getAllGawparivar);
router.put("/updategawparivar/:id", gawparivarController.updateGawparivar);
router.delete("/deletegawparivar/:id", gawparivarController.deleteGawparivar);

module.exports = router;