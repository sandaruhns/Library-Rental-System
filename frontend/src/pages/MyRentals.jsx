
import { useEffect, useState } from "react";
import api from "../services/api";

function MyRentals() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const sessionId = localStorage.getItem("sessionId");

                const response = await api.get("/orders/my-orders", {
                    params: { sessionId }
                });

                setOrders(response.data.orders || response.data);
            } catch (err) {
                setError(
                    err.response?.data?.message || "Unable to load rental history."
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    if (loading) {
        return <p className="status-message">Loading your rentals...</p>;
    }

    return (
        <section className="rentals-page">
            <div className="books-heading">
                <p className="eyebrow">YOUR RENTAL HISTORY</p>
                <h1>My Rentals</h1>
                <p>View your current and previous book rentals.</p>
            </div>

            {error ? (
                <p className="status-message">{error}</p>
            ) : orders.length === 0 ? (
                <div className="empty-cart">
                    <h2>No rental orders yet</h2>
                    <p>Your rental orders will appear here.</p>
                </div>
            ) : (
                <div className="rentals-list">
                    {orders.map((order) => (
                        <div className="rental-card" key={order._id}>
                            <div className="rental-header">
                                <div>
                                    <h3>Order #{order._id}</h3>
                                    <p>
                                        Ordered on:{" "}
                                        {new Date(order.orderDate).toLocaleDateString()}
                                    </p>
                                </div>

                                <span className={`rental-status ${order.status?.toLowerCase()}`}>
                                    {order.status}
                                </span>
                            </div>

                            <div className="rental-books">
                                {order.items.map((item, index) => (
                                    <div className="rental-book" key={item._id || index}>
                                        <div>
                                            <h4>{item.book?.title || "Book"}</h4>
                                            <p>{item.book?.author || ""}</p>
                                            <p>Format: {item.format}</p>
                                            <p>Quantity: {item.quantity}</p>
                                        </div>
                                        <p>Rs. {item.rentalFee}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="rental-footer">
                                <p>
                                    Due Date:{" "}
                                    {new Date(order.dueDate).toLocaleDateString()}
                                </p>
                                <h3>Total: Rs. {order.totalFee}</h3>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default MyRentals;
