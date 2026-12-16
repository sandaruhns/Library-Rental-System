
const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
    book: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Book",
        required: true
    },
    format: {
        type: String,
        enum: ["Hardcover", "Paperback", "E-Book"],
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    rentalFee: {
        type: Number,
        required: true,
        min: 0
    }
});

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },
    sessionId: {
        type: String,
        default: null
    },
    email: {
    type: String,
    required: true
    },
    items: [orderItemSchema],
    totalFee: {
        type: Number,
        required: true
    },
    orderDate: {
        type: Date,
        default: Date.now
    },
    dueDate: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["Active", "Returned", "Overdue"],
        default: "Active"
    }
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);
