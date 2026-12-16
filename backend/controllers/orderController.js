
const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Book = require("../models/Book");
const { sendRentalConfirmation } = require("../services/emailService");


const checkout = async (req, res) => {
    try {
        const { sessionId, email } = req.body;
        const customerEmail = req.user?.email || email;

        if (!customerEmail) {
            return res.status(400).json({
                message: "Email address is required for checkout"
            });
        }

        let cart;

        if (req.user) {
            cart = await Cart.findOne({ user: req.user._id })
                .populate("items.book");
        } else {
            if (!sessionId) {
                return res.status(400).json({
                    message: "Session ID is required for guest checkout"
                });
            }

            cart = await Cart.findOne({ sessionId })
                .populate("items.book");
        }

        if (!cart || cart.items.length === 0) {
            return res.status(400).json({
                message: "Your cart is empty"
            });
        }

        // Validate book availability
        for (const item of cart.items) {
            if (!item.book) {
                return res.status(404).json({
                    message: "A book in your cart no longer exists"
                });
            }

            if (item.quantity > item.book.availableCopies) {
                return res.status(400).json({
                    message: `Not enough copies available for ${item.book.title}`
                });
            }
        }

        // Calculate rental fees
        const RENTAL_FEE_PER_BOOK = 100;

        const orderItems = cart.items.map(item => ({
            book: item.book._id,
            format: item.format,
            quantity: item.quantity,
            rentalFee: RENTAL_FEE_PER_BOOK * item.quantity
        }));

        const totalFee = orderItems.reduce(
            (total, item) => total + item.rentalFee,
            0
        );

        // Set due date to 14 days from now
        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 14);

        // Reduce available book copies
        for (const item of cart.items) {
            await Book.findByIdAndUpdate(item.book._id, {
                $inc: { availableCopies: -item.quantity }
            });
        }

        // Create rental order
        const order = await Order.create({
            user: req.user ? req.user._id : null,
            sessionId: req.user ? null : sessionId,
            email: customerEmail,
            items: orderItems,
            totalFee,
            dueDate
        });

        // Clear cart after order creation
        cart.items = [];
        await cart.save();

        // Send confirmation email separately
        let emailSent = true;

        try {
            await sendRentalConfirmation(customerEmail, order);
        } catch (emailError) {
            emailSent = false;
            console.error("Email sending failed:", emailError);
        }

        return res.status(201).json({
            message: emailSent
                ? "Rental order created and confirmation email sent"
                : "Rental order created successfully, but confirmation email could not be sent",
            emailSent,
            order
        });

    } catch (error) {
        console.error("Checkout error:", error);

        return res.status(500).json({
            message: "Checkout failed",
            error: error.message
        });
    }
};


const getMyOrders = async (req, res) => {
    try {
        const { sessionId } = req.query;

        let query;

        if (req.user) {
            query = { user: req.user._id };
        } else {
            if (!sessionId) {
                return res.status(400).json({
                    message: "Session ID is required"
                });
            }

            query = { sessionId };
        }

        const orders = await Order.find(query)
            .populate("items.book", "title author coverImage")
            .sort({ orderDate: -1 });

        res.status(200).json({
            success: true,
            totalOrders: orders.length,
            orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve orders",
            error: error.message
        });
    }
};

module.exports = { checkout, getMyOrders };
