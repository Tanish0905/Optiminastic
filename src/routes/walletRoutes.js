const express = require("express");
const router = express.Router();
const { getBalance } = require("../controllers/walletController");
const clientMiddleware = require("../middleware/clientMiddleware");

router.get("/balance", clientMiddleware, getBalance);

module.exports = router;