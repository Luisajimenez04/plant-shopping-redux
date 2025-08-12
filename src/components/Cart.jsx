import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, removeFromCart } from "../features/cartSlice";
import { Link } from "react-router-dom";

export default function Cart() {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Carrito de Compras</h2>
      <p>Total de artículos: {totalItems}</p>
      <p>Total a pagar: {totalPrice} COP</p>

      {cart.length === 0 && <p>Tu carrito está vacío.</p>}

      {cart.map(item => (
        <div key={item.id} style={{ borderBottom: "1px solid #ccc", padding: "10px 0", display: "flex", gap: "12px", alignItems: "center" }}>
          <img src={item.image} alt={item.name} width="100" />
          <div style={{flex:1}}>
            <h3>{item.name}</h3>
            <p>Precio unitario: {item.price} COP</p>
            <p>Cantidad: {item.quantity}</p>
            <div>
              <button onClick={() => dispatch(increment(item.id))}>+</button>
              <button onClick={() => dispatch(decrement(item.id))} style={{marginLeft:8}}>-</button>
              <button onClick={() => dispatch(removeFromCart(item.id))} style={{marginLeft:8}}>Eliminar</button>
            </div>
          </div>
        </div>
      ))}

      <div style={{marginTop:20}}>
        <button onClick={() => alert("Próximamente")}>Pagar</button>
        <Link to="/products" style={{marginLeft:10}}>
          <button>Continuar Comprando</button>
        </Link>
      </div>
    </div>
  );
}
