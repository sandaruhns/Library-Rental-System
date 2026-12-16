
const express = require("express");
const router = express.Router();

const {
    getOrCreateCart,
    addToCart,
    updateCartItem,
    removeFromCart
} = require("../controllers/cartController");

const { protect } = require("../middleware/authMiddleware");

// Guest and authenticated cart routes
router.post("/get", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }
    next();
}, getOrCreateCart);

router.post("/add", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }
    next();
}, addToCart);

router.put("/update/:itemId", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }
    next();
}, updateCartItem);

router.delete("/remove/:itemId", (req, res, next) => {
    if (req.headers.authorization) {
        return protect(req, res, next);
    }
    next();
}, removeFromCart);

module.exports = router;
