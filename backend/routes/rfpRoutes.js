const express = require("express");
const router = express.Router();
const rfpController = require("../controllers/rfpController");

router.post("/create", rfpController.createRFP);
router.get("/", rfpController.getAllRFPs);
router.get("/:id", rfpController.getRFPById);
router.delete("/:id", rfpController.deleteRFP);

module.exports = router;
