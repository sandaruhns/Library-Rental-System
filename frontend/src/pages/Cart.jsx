
import { useEffect, useState } from "react";
import { Trash2, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Cart() {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState("");

    const sessionId = localStorage.getItem("sessionId");

    const fetchCart = async () => {
        try {
            const response = await api.post("/cart/get", { sessionId });
            setCart(response.data.cart || response.data);
        } catch (error) {
            setMessage("Unable to load your cart.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const updateQuantity = async (itemId, quantity) => {
        try {
            await api.put(`/cart/update/${itemId}`, {
                sessionId,
                quantity: Number(quantity)
            });
            fetchCart();
        } catch (error) {
            setMessage(error.response?.data?.message || "Unable to update quantity.");
        }
    };

    const removeItem = async (itemId) => {
        try {
            await api.delete(`/cart/remove/${itemId}`, {
                data: { sessionId }
            });
            fetchCart();
            setMessage("Item removed from cart.");
        } catch (error) {
            setMessage("Unable to remove item.");
        }
    };

    if (loading) return <p className="status-message">Loading cart...</p>;

    const items = cart?.items || [];

    return (
        <section className="cart-page">
            <div className="books-heading">
                <p className="eyebrow">YOUR SELECTION</p>
                <h1>Shopping Cart</h1>
                <p>Review your selected books before checkout.</p>
            </div>

            {message && <p className="cart-message">{message}</p>}

            {items.length === 0 ? (
                <div className="empty-cart">
                    <ShoppingCart size={45} />
                    <h2>Your cart is empty</h2>
                    <p>Explore our collection and add some books.</p>
                    <Link to="/books" className="primary-button">
                        Explore Books
                    </Link>
                </div>
            ) : (
                <div className="cart-items">
                    {items.map((item) => (
                        <div className="cart-item" key={item._id}>
                            <div>
                                <h3>{item.book?.title || "Book"}</h3>
                                <p>{item.book?.author || ""}</p>
                                <p>Format: {item.format}</p>
                            </div>

                            <div className="cart-item-actions">
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={(e) =>
                                        updateQuantity(item._id, e.target.value)
                                    }
                                />
                                <button onClick={() => removeItem(item._id)}>
                                    <Trash2 size={18} />
                                    Remove
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="cart-total">
                        <p>Rental fee: Rs. 100 per copy</p>

                        <h3>
                            Total: Rs. {items.reduce(
                                (total, item) => total + item.quantity * 100,
                                0
                            )}
                        </h3>

                        <Link to="/checkout" className="primary-button">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            )}
        </section>
    );
}

export default Cart;
