
const express = require("express");
const router = express.Router();

const {
    checkout,
    getMyOrders
} = require("../controllers/orderController");

const { protect } = require("../middleware/authMiddleware");

// Checkout
router.post("/checkout", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }

    next();
}, checkout);

// Get rental order history
router.get("/my-orders", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }

    next();
}, getMyOrders);

module.exports = router;
