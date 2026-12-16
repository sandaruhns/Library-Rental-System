const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const { initializeGridFS } = require("./config/gridfs");
const imageRoutes = require("./routes/imageRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

dotenv.config();



const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Connect MongoDB
connectDB().then(() => {
    initializeGridFS();
});

// Test route
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Library Rental Management API is running!"
    });
});



app.use("/api/auth", authRoutes);
app.use("/api/books", bookRoutes);
app.use("/api/images", imageRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

console.log("Email configured:", !!process.env.EMAIL_USER);
console.log("Password configured:", !!process.env.EMAIL_PASS);

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});