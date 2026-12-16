
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

console.log("Email service user:", process.env.EMAIL_USER);
console.log("Email service password exists:", !!process.env.EMAIL_PASS);
console.log("Email password length:", process.env.EMAIL_PASS?.length);

const sendRentalConfirmation = async (email, order) => {
    const bookDetails = order.items.map(item => `
        <li>
            Book ID: ${item.book}
            <br>
            Format: ${item.format}
            <br>
            Quantity: ${item.quantity}
            <br>
            Rental Fee: Rs. ${item.rentalFee}
        </li>
    `).join("");

    const mailOptions = {
        from: process.env.EMAIL_USER,
        to: email,
        subject: "Library Rental Confirmation",
        html: `
            <h2>Your Rental Order is Confirmed!</h2>

            <p>Thank you for renting books from our library.</p>

            <p><strong>Order ID:</strong> ${order._id}</p>

            <p><strong>Order Date:</strong>
            ${new Date(order.orderDate).toDateString()}</p>

            <p><strong>Due Date:</strong>
            ${new Date(order.dueDate).toDateString()}</p>

            <h3>Rental Summary</h3>
            <ul>${bookDetails}</ul>

            <h3>Total Fee: Rs. ${order.totalFee}</h3>

            <p>Please return your books on or before the due date.</p>

            <p>Thank you!</p>
        `
    };

    await transporter.sendMail(mailOptions);
};

module.exports = { sendRentalConfirmation };
