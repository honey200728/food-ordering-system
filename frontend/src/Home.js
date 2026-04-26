import { useState } from "react";
import Navbar from "./Navbar";
import "./App.css";

function Home() {
  const foods = [
    {
      id: 1,
      name: "Pizza",
      price: 200,
      image:
        "https://cdn.pixabay.com/photo/2017/12/09/08/18/pizza-3007395_1280.jpg",
    },
    {
      id: 2,
      name: "Burger",
      price: 120,
      image:
        "https://cdn.pixabay.com/photo/2016/03/05/19/02/hamburger-1238246_1280.jpg",
    },
    {
      id: 3,
      name: "Biryani",
      price: 250,
      image:
        "https://cdn.pixabay.com/photo/2021/02/07/15/43/biryani-5991119_1280.jpg",
    },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }
    alert("Order placed successfully ✅");
    setCart([]);
  };

  return (
    <div className="home">
      <Navbar />

      <h1>Food Menu</h1>

      <div className="grid">
        {foods.map((item) => (
          <div className="card" key={item.id}>
            <img
              src={item.image}
              alt={item.name}
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/200")
              }
            />
            <h3>{item.name}</h3>
            <p>₹{item.price}</p>
            <button onClick={() => addToCart(item)}>Add</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Cart</h2>

        {cart.length === 0 && <p>No items</p>}

        {cart.map((item, i) => (
          <p key={i}>
            {item.name} - ₹{item.price}
          </p>
        ))}

        <h3>Total: ₹{total}</h3>

        <button className="order-btn" onClick={placeOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}

export default Home;