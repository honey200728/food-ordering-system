import { useEffect, useState } from "react";
import Navbar from "./Navbar";

function Orders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/orders")
      .then(res => res.json())
      .then(data => setOrders(data));
  }, []);

  return (
    <div>
      <Navbar />
      <h1>📦 Order History</h1>

      {orders.map((order, i) => (
        <div key={i}>
          <p>Date: {order.date}</p>
          {order.items.map((item, j) => (
            <div key={j}>
              {item.name} x {item.qty}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;