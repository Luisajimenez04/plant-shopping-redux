import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { addToCart } from "../features/cartSlice";

export default function Products() {
  const products = useSelector(state => state.products);
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const isInCart = (id) => cart.some(item => item.id === id);

  // group products by category for simple UI
  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div style={{ padding: "20px" }}>
      <h2>Catálogo de Plantas</h2>
      {categories.map(cat => (
        <div key={cat} style={{ marginBottom: "18px" }}>
          <h3>{cat}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {products.filter(p => p.category === cat).map(product => (
              <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", textAlign: "center" }}>
                <img src={product.image} alt={product.name} width="150" />
                <h3>{product.name}</h3>
                <p>{product.price} COP</p>
                <button
                  disabled={isInCart(product.id)}
                  onClick={() => dispatch(addToCart(product))}
                >
                  {isInCart(product.id) ? "Agregado" : "Añadir a la cesta"}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
