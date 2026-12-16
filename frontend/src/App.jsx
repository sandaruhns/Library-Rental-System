
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { BookOpen, ShoppingCart, User, LogOut } from "lucide-react";
import "./App.css";

import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyRentals from "./pages/MyRentals";
import Login from "./pages/Login";
import Register from "./pages/Register";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div>
          <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Discover books.<br />Rent and read more.</h1>
          <p className="hero-description">
            Explore our collection of books and find your next favourite read.
          </p>
          <Link to="/books" className="primary-button">
            Explore Books
          </Link>
        </div>
      </section>

      <section className="featured">
        <p className="eyebrow">EXPLORE OUR COLLECTION</p>
        <h2>Find your next favourite book</h2>
        <p>Browse fiction, academic books, comics and more.</p>
      </section>
    </div>
  );
}

function Navbar() {
  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user") || "null");
  });

  const navigate = useNavigate();

  useEffect(() => {
    const handleStorageChange = () => {
      setUser(JSON.parse(localStorage.getItem("user") || "null"));
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <BookOpen size={25} />
        <span>BookNest</span>
      </Link>

      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/my-rentals">My Rentals</Link>
      </nav>

      <div className="nav-actions">
        <Link to="/cart" aria-label="Shopping cart">
          <ShoppingCart size={21} />
        </Link>

        {user ? (
          <div className="nav-profile">
            <User size={21} />
            <span>{user.name}</span>

            <button onClick={handleLogout} className="logout-button">
              <LogOut size={17} />
              Logout
            </button>
          </div>
        ) : (
          <Link to="/login" aria-label="Login">
            <User size={21} />
          </Link>
        )}
      </div>
    </header>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/my-rentals" element={<MyRentals />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
