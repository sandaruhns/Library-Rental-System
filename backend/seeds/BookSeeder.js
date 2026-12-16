
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Book = require("../models/Book");

dotenv.config();

const books = [
    {
        title: "The Alchemist",
        author: "Paulo Coelho",
        description: "A young shepherd travels in search of his personal legend.",
        category: "Fiction",
        format: "Paperback",
        availableCopies: 5
    },
    {
        title: "Harry Potter and the Philosopher's Stone",
        author: "J.K. Rowling",
        description: "A young wizard discovers his magical heritage.",
        category: "Fiction",
        format: "Hardcover",
        availableCopies: 8
    },
    {
        title: "The Hobbit",
        author: "J.R.R. Tolkien",
        description: "Bilbo Baggins embarks on an unexpected adventure.",
        category: "Fiction",
        format: "Paperback",
        availableCopies: 4
    },
    {
        title: "Atomic Habits",
        author: "James Clear",
        description: "A practical guide to building good habits.",
        category: "Non-Fiction",
        format: "Hardcover",
        availableCopies: 6
    },
    {
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        description: "Lessons about financial literacy and wealth building.",
        category: "Non-Fiction",
        format: "Paperback",
        availableCopies: 3
    },
    {
        title: "The Psychology of Money",
        author: "Morgan Housel",
        description: "Explores how people think about money and financial decisions.",
        category: "Non-Fiction",
        format: "Paperback",
        availableCopies: 7
    },
    {
        title: "Clean Code",
        author: "Robert C. Martin",
        description: "Principles and practices for writing maintainable software.",
        category: "Academic",
        format: "Hardcover",
        availableCopies: 5
    },
    {
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        description: "A comprehensive textbook on computer algorithms.",
        category: "Academic",
        format: "Hardcover",
        availableCopies: 2
    },
    {
        title: "The Pragmatic Programmer",
        author: "David Thomas and Andrew Hunt",
        description: "Practical advice for professional software developers.",
        category: "Academic",
        format: "Paperback",
        availableCopies: 4
    },
    {
        title: "Computer Networking: A Top-Down Approach",
        author: "James Kurose and Keith Ross",
        description: "An introduction to computer networking concepts.",
        category: "Academic",
        format: "E-Book",
        availableCopies: 10
    },
    {
        title: "One Piece Volume 1",
        author: "Eiichiro Oda",
        description: "Monkey D. Luffy begins his journey to become the Pirate King.",
        category: "Comics",
        format: "Paperback",
        availableCopies: 6
    },
    {
        title: "Batman: Year One",
        author: "Frank Miller",
        description: "A retelling of Batman's early days in Gotham City.",
        category: "Comics",
        format: "Hardcover",
        availableCopies: 3
    },
    {
        title: "Spider-Man: Blue",
        author: "Jeph Loeb",
        description: "A story exploring Peter Parker's memories and relationships.",
        category: "Comics",
        format: "Paperback",
        availableCopies: 4
    },
    {
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        description: "A story of wealth, love and ambition in the Jazz Age.",
        category: "Fiction",
        format: "Paperback",
        availableCopies: 5
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "A dystopian novel about surveillance and totalitarianism.",
        category: "Fiction",
        format: "E-Book",
        availableCopies: 9
    },
    {
        title: "Think and Grow Rich",
        author: "Napoleon Hill",
        description: "A classic book about personal achievement and success.",
        category: "Non-Fiction",
        format: "Paperback",
        availableCopies: 2
    },
    {
        title: "Deep Work",
        author: "Cal Newport",
        description: "Explains how focused work improves productivity.",
        category: "Non-Fiction",
        format: "Hardcover",
        availableCopies: 5
    },
    {
        title: "Database System Concepts",
        author: "Abraham Silberschatz",
        description: "A textbook covering database architecture and management.",
        category: "Academic",
        format: "E-Book",
        availableCopies: 8
    },
    {
        title: "Naruto Volume 1",
        author: "Masashi Kishimoto",
        description: "Naruto Uzumaki begins his journey to become Hokage.",
        category: "Comics",
        format: "Paperback",
        availableCopies: 7
    },
    {
        title: "Watchmen",
        author: "Alan Moore",
        description: "A graphic novel exploring superheroes and society.",
        category: "Comics",
        format: "Hardcover",
        availableCopies: 3
    }
];

const seedBooks = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        // Avoid duplicate seed data
        await Book.deleteMany({
            title: { $in: books.map(book => book.title) }
        });

        await Book.insertMany(books);

        console.log(`${books.length} books inserted successfully!`);

        await mongoose.connection.close();
        process.exit(0);

    } catch (error) {
        console.error("Book seeding failed:", error.message);
        await mongoose.connection.close();
        process.exit(1);
    }
};

seedBooks();
