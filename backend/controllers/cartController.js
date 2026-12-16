
const Cart = require("../models/Cart");
const Book = require("../models/Book");

// Get or create cart

const getOrCreateCart = async (req, res) => {
    try {
        const { sessionId } = req.body;
        const userId = req.user?._id;

        if (!userId && !sessionId) {
            return res.status(400).json({
                message: "Session ID is required for guest users"
            });
        }

        const query = userId
            ? { user: userId }
            : { sessionId };

        let cart = await Cart.findOne(query);

        if (!cart) {
            cart = await Cart.create({
                ...(userId ? { user: userId } : { sessionId }),
                items: []
            });
        }

        // Populate book details inside cart items
        cart = await cart.populate(
            "items.book",
            "title author category format availableCopies coverImage"
        );

        res.status(200).json({
            message: "Cart retrieved successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve cart",
            error: error.message
        });
    }
};


// Add book to cart
const addToCart = async (req, res) => {
    try {
        const { bookId, format, quantity = 1, sessionId } = req.body;

        const userId = req.user?._id;

        if (!userId && !sessionId) {
            return res.status(400).json({
                message: "Session ID is required"
            });
        }

        if (!bookId || !format || !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Valid book, format and quantity are required"
            });
        }

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (!["Hardcover", "Paperback", "E-Book"].includes(format)) {
            return res.status(400).json({
                message: "Invalid book format"
            });
        }

        const query = userId
            ? { user: userId }
            : { sessionId };

        let cart = await Cart.findOne(query);

        if (!cart) {
            cart = await Cart.create({
                ...(userId ? { user: userId } : { sessionId }),
                items: []
            });
        }

        const existingItem = cart.items.find(
            item =>
                item.book.toString() === bookId &&
                item.format === format
        );

        const currentQuantity = existingItem
            ? existingItem.quantity
            : 0;

        if (currentQuantity + quantity > book.availableCopies) {
            return res.status(400).json({
                message: "Not enough available copies"
            });
        }

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.items.push({
                book: bookId,
                format,
                quantity
            });
        }

        await cart.save();

        res.status(200).json({
            message: "Book added to cart successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add book to cart",
            error: error.message
        });
    }
};

// Update cart item quantity
const updateCartItem = async (req, res) => {
    try {
        const { quantity, sessionId } = req.body;
        const { itemId } = req.params;

        const userId = req.user?._id;

        if (!userId && !sessionId) {
            return res.status(400).json({
                message: "Session ID is required"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity must be at least 1"
            });
        }

        const query = userId
            ? { user: userId }
            : { sessionId };

        const cart = await Cart.findOne(query);

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.id(itemId);

        if (!item) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        const book = await Book.findById(item.book);

        if (!book || quantity > book.availableCopies) {
            return res.status(400).json({
                message: "Requested quantity is unavailable"
            });
        }

        item.quantity = quantity;

        await cart.save();

        res.status(200).json({
            message: "Cart updated successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update cart",
            error: error.message
        });
    }
};

// Remove cart item
const removeFromCart = async (req, res) => {
    try {
        const { sessionId } = req.body;
        const userId = req.user?._id;

        if (!userId && !sessionId) {
            return res.status(400).json({
                message: "Session ID is required"
            });
        }

        const query = userId
            ? { user: userId }
            : { sessionId };

        const cart = await Cart.findOne(query);

        if (!cart) {
            return res.status(404).json({
                message: "Cart not found"
            });
        }

        const item = cart.items.id(req.params.itemId);

        if (!item) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        item.deleteOne();

        await cart.save();

        res.status(200).json({
            message: "Item removed successfully",
            cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to remove item",
            error: error.message
        });
    }
};

module.exports = {
    getOrCreateCart,
    addToCart,
    updateCartItem,
    removeFromCart
};
