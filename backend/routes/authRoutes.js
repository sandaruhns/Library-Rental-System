const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/authController");

router.post("/register", registerUser);
router.post("/login", loginUser);

const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.get("/profile", protect, (req, res) => {
    res.json({
        message: "Authenticated successfully",
        user: req.user
    });
});

router.get("/admin-test", protect, admin, (req, res) => {
    res.json({
        message: "Welcome Admin!"
    });
});

module.exports = router;