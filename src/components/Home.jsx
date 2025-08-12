import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{
      backgroundImage: "url('/img/plant3.svg')",
      backgroundSize: "cover",
      height: "80vh",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      color: "white",
      textShadow: "1px 1px 3px black"
    }}>
      <h1>Paradise Nursery</h1>
      <p>La mejor tienda de plantas de interior para decorar tu hogar</p>
      <Link to="/products" style={{
        background: "#4caf50",
        color: "white",
        padding: "10px 20px",
        borderRadius: "5px",
        textDecoration: "none"
      }}>Comenzar</Link>
    </div>
  );
}
