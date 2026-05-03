const express = require('express');
const router = express.Router();
const { masterController } = require('../controllers/master.controller.js');
router.get('/filteroptions', masterController.filterGawparivarbyChurch);
router.get('/filterfamilyheads', masterController.filterMembersByGawparivar);
module.exports = router;