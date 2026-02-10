const express = require("express");
const router = express.Router();
const { bfhlHandler, healthHandler } = require("../controllers/bfhlController");

router.post("/bfhl", bfhlHandler);
router.get("/health", healthHandler);

module.exports = router;
