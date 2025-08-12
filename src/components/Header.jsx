import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

export default function Header() {
  const cart = useSelector(state => state.cart);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header style={{ padding: "10px", background: "#2d572c", color: "white" }}>
      <div style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
        <h1 style={{margin:0}}>Paradise Nursery</h1>
        <nav>
          <Link to="/" style={{ color: "white", marginRight: "15px" }}>Inicio</Link>
          <Link to="/products" style={{ color: "white", marginRight: "15px" }}>Productos</Link>
          <Link to="/cart" style={{ color: "white" }}>
            🛒 ({totalItems})
          </Link>
        </nav>
      </div>
    </header>
  );
}
