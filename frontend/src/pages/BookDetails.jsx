
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import api from "../services/api";

function BookDetails() {
    const { id } = useParams();

    const [book, setBook] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    useEffect(() => {
        const fetchBook = async () => {
            try {
                const response = await api.get(`/books/${id}`);
                setBook(response.data.book || response.data);
            } catch (error) {
                setMessage("Unable to load book details.");
            } finally {
                setLoading(false);
            }
        };

        fetchBook();
    }, [id]);

    const handleAddToCart = async () => {
        try {
            let sessionId = localStorage.getItem("sessionId");

            if (!sessionId) {
                sessionId = crypto.randomUUID();
                localStorage.setItem("sessionId", sessionId);
            }

            await api.post("/cart/add", {
                sessionId,
                bookId: book._id,
                format: book.format,
                quantity: 1
            });

            setMessage("Book added to your cart successfully!");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Unable to add book to cart."
            );
        }
    };

    if (loading) return <p className="status-message">Loading...</p>;

    if (!book) return <p className="status-message">{message}</p>;

    return (
        <section className="book-details-page">
            <Link to="/books" className="back-link">
                <ArrowLeft size={18} /> Back to Books
            </Link>

            <div className="details-container">
                <div className="details-cover">
                    {book.coverImage ? (
                        <img
                            src={`http://localhost:5000/api/images/${book._id}`}
                            alt={book.title}
                        />
                    ) : (
                        <span>📚</span>
                    )}
                </div>

                <div className="details-info">
                    <span className="book-category">{book.category}</span>

                    <h1>{book.title}</h1>

                    <p className="details-author">By {book.author}</p>

                    <p className="details-description">{book.description}</p>

                    <div className="details-meta">
                        <p><strong>Format:</strong> {book.format}</p>
                        <p><strong>Availability:</strong> {book.availableCopies > 0
                            ? `${book.availableCopies} copies available`
                            : "Currently unavailable"}</p>
                    </div>

                    <button
                        className="primary-button cart-button"
                        onClick={handleAddToCart}
                        disabled={book.availableCopies < 1}
                    >
                        <ShoppingCart size={18} />
                        {book.availableCopies > 0 ? "Add to Cart" : "Unavailable"}
                    </button>

                    {message && <p className="cart-message">{message}</p>}
                </div>
            </div>
        </section>
    );
}

export default BookDetails;
