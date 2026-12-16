
import { useEffect, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import api from "../services/api";
import { Link } from "react-router-dom";

function Books() {
    const [books, setBooks] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [format, setFormat] = useState("");
    const [availability, setAvailability] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                setLoading(true);

                const response = await api.get("/books", {
                    params: {
                        search,
                        category,
                        format,
                        availability,
                        page: 1,
                        limit: 20
                    }
                });

                setBooks(response.data.books || []);
                setError("");
            } catch (err) {
                setError("Unable to load books. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(fetchBooks, 300);

        return () => clearTimeout(timer);
    }, [search, category, format, availability]);

    return (
        <section className="books-page">
            <div className="books-heading">
                <p className="eyebrow">OUR COLLECTION</p>
                <h1>Explore Books</h1>
                <p>Find your next favourite read from our collection.</p>
            </div>

            <div className="filter-section">
                <div className="search-box">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search by title, author or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="filter-controls">
                    <SlidersHorizontal size={19} />

                    <select value={category} onChange={(e) => setCategory(e.target.value)}>
                        <option value="">All Categories</option>
                        <option value="Fiction">Fiction</option>
                        <option value="Non-Fiction">Non-Fiction</option>
                        <option value="Academic">Academic</option>
                        <option value="Comics">Comics</option>
                    </select>

                    <select value={format} onChange={(e) => setFormat(e.target.value)}>
                        <option value="">All Formats</option>
                        <option value="Hardcover">Hardcover</option>
                        <option value="Paperback">Paperback</option>
                        <option value="E-Book">E-Book</option>
                    </select>

                    <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
                        <option value="">All Availability</option>
                        <option value="available">Available</option>
                        <option value="unavailable">Unavailable</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <p className="status-message">Loading books...</p>
            ) : error ? (
                <p className="status-message">{error}</p>
            ) : books.length === 0 ? (
                <p className="status-message">No books found.</p>
            ) : (
                <div className="books-grid">
                    {books.map((book) => (
                        <Link
                            to={`/books/${book._id}`}
                            className="book-card"
                            key={book._id}
                        >
                            <div className="book-cover">
                                {book.coverImage ? (
                                    <img
                                        src={`http://localhost:5000/api/images/${book._id}`}
                                        alt={book.title}
                                    />
                                ) : (
                                    <span>📚</span>
                                )}
                            </div>

                            <div className="book-info">
                                <span className="book-category">{book.category}</span>
                                <h3>{book.title}</h3>
                                <p>{book.author}</p>

                                <div className="book-footer">
                                    <span>
                                        {book.availableCopies > 0
                                            ? `${book.availableCopies} available`
                                            : "Unavailable"}
                                    </span>
                                    <span>{book.format}</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Books;
