import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";

const Navbar = () => {
  const { cart, wishlist } = useContext(StoreContext);

  return (
    <nav className="navbar">
      <h2>🛍️ FakeStore</h2>
      <div>
        <Link to="/">Home</Link>
        <Link to="/cart">Cart ({cart.length})</Link>
        <Link to="/wishlist">Wishlist ({wishlist.length})</Link>
      </div>
    </nav>
  );
};

export default Navbar;
