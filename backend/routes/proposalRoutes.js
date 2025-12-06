const express = require("express");
const router = express.Router();
const proposalController = require("../controllers/proposalController");

router.post("/send-rfp", proposalController.sendRFP);
router.post("/create", proposalController.createProposal);
router.get("/rfp/:rfpId", proposalController.getProposalsByRFP);
router.get("/compare/:rfpId", proposalController.compareProposals);

module.exports = router;
