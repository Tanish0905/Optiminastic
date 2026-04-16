const express = require("express");
const router = express.Router();
const { createOrder, getOrder } = require("../controllers/orderController");
const clientMiddleware = require("../middleware/clientMiddleware");

router.post("/", clientMiddleware, createOrder);
router.get("/:id", clientMiddleware, getOrder);

module.exports = router;