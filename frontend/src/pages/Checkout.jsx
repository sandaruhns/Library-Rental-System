
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function Checkout() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const sessionId = localStorage.getItem("sessionId");

    const handleCheckout = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            const response = await api.post("/orders/checkout", {
                sessionId,
                email
            });

            navigate("/order-success", {
                state: { order: response.data.order || response.data }
            });

        } catch (err) {
            setError(
                err.response?.data?.message || "Checkout failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="checkout-page">
            <div className="books-heading">
                <p className="eyebrow">ALMOST THERE</p>
                <h1>Checkout</h1>
                <p>Enter your email address to complete your rental.</p>
            </div>

            <form className="checkout-form" onSubmit={handleCheckout}>
                <label htmlFor="email">Email Address</label>

                <input
                    id="email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <p className="checkout-note">
                    Your rental confirmation will be sent to this email address.
                </p>

                {error && <p className="checkout-error">{error}</p>}

                <button
                    type="submit"
                    className="primary-button"
                    disabled={loading}
                >
                    {loading ? "Processing..." : "Place Rental Order"}
                </button>
            </form>
        </section>
    );
}

export default Checkout;
