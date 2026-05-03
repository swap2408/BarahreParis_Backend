const express = require("express");
const router = express.Router();
const { memberController } = require("../controllers/Member.controller.js");
router.post("/addmember", memberController.addMember);
router.get("/getmembers", memberController.getAllMembers);
router.put("/updatemember/:id", memberController.updateMember);
router.delete("/deletemember/:id", memberController.deleteMember);
module.exports = router;