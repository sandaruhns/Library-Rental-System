
import { Link, useLocation } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function OrderSuccess() {
    const location = useLocation();
    const order = location.state?.order;

    if (!order) {
        return (
            <section className="order-success-page">
                <h2>No order information found.</h2>
                <Link to="/books" className="primary-button">
                    Explore Books
                </Link>
            </section>
        );
    }

    return (
        <section className="order-success-page">
            <div className="success-icon">
                <CheckCircle size={65} />
            </div>

            <h1>Rental Order Successful!</h1>
            <p>Your book rental order has been placed successfully.</p>

            <div className="order-summary">
                <h2>Order Summary</h2>

                <p>
                    <strong>Order ID:</strong> {order._id}
                </p>

                <p>
                    <strong>Order Date:</strong>{" "}
                    {new Date(order.orderDate).toLocaleDateString()}
                </p>

                <p>
                    <strong>Due Date:</strong>{" "}
                    {new Date(order.dueDate).toLocaleDateString()}
                </p>

                <p>
                    <strong>Total Fee:</strong> Rs. {order.totalFee}
                </p>

                <p>
                    <strong>Status:</strong> {order.status}
                </p>
            </div>

            <p className="success-message">
                Your rental confirmation will be sent to your email address.
            </p>

            <Link to="/books" className="primary-button">
                Continue Exploring
            </Link>
        </section>
    );
}

export default OrderSuccess;
