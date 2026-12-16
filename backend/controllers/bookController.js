
const Book = require("../models/Book");

// Create a new book
const createBook = async (req, res) => {
    try {
        const {
            title,
            author,
            description,
            category,
            format,
            availableCopies
        } = req.body;

        const book = await Book.create({
            title,
            author,
            description,
            category,
            format,
            availableCopies
        });

        res.status(201).json({
            message: "Book created successfully",
            book
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to create book",
            error: error.message
        });
    }
};

// Get all books

const getAllBooks = async (req, res) => {
    try {
        const {
            search,
            category,
            format,
            availability,
            page = 1,
            limit = 10
        } = req.query;

        const filter = {};

        // Search by title, author or description
        if (search) {
            filter.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } },
                { description: { $regex: search, $options: "i" } }
            ];
        }

        // Filter by category
        if (category) {
            filter.category = category;
        }

        // Filter by format
        if (format) {
            filter.format = format;
        }

        // Filter by availability
        if (availability === "available") {
            filter.availableCopies = { $gt: 0 };
        } else if (availability === "unavailable") {
            filter.availableCopies = 0;
        }

        // Pagination
        const currentPage = Math.max(1, parseInt(page, 10) || 1);
        const perPage = Math.min(
            50,
            Math.max(1, parseInt(limit, 10) || 10)
        );

        const skip = (currentPage - 1) * perPage;

        const books = await Book.find(filter)
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(perPage);

        const totalBooks = await Book.countDocuments(filter);

        res.status(200).json({
            success: true,
            totalBooks,
            currentPage,
            totalPages: Math.ceil(totalBooks / perPage),
            books
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve books",
            error: error.message
        });
    }
};


// Get a single book
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json(book);

    } catch (error) {
        res.status(400).json({
            message: "Invalid book ID",
            error: error.message
        });
    }
};

// Update a book
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to update book",
            error: error.message
        });
    }
};

// Delete a book
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: "Failed to delete book",
            error: error.message
        });
    }
};

module.exports = {
    createBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook
};
