
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    uploadBookCover,
    getBookCover
} = require("../controllers/imageController");

const { protect } = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.post(
    "/:id",
    protect,
    admin,
    upload.single("cover"),
    uploadBookCover
);

router.get("/:id", getBookCover);

module.exports = router;
