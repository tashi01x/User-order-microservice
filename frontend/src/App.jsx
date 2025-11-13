import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [combined, setCombined] = useState(null);
  const [userId, setUserId] = useState("");

  // USERS SERVICE
  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:8000/users");
    setUsers(res.data);
  };

  // ORDERS SERVICE
  const fetchOrders = async () => {
    const res = await axios.get("http://localhost:8001/orders");
    setOrders(res.data);
  };

  // GATEWAY SERVICE
  const fetchCombined = async () => {
    if (!userId) {
      alert("Please enter a user ID!");
      return;
    }
    const res = await axios.get(`http://localhost:8002/user-orders/${userId}`);
    setCombined(res.data);
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <div className="container">
      <h1>🌐 Microservices Demo Dashboard</h1>

      {/* FLOATING GATEWAY SERVICE SECTION */}
      <div className="floating-gateway">
        <h2>🔗 Gateway Service</h2>
        <div className="gateway-controls">
          <input
            type="number"
            placeholder="Enter User ID"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
          />
          <button className="gateway-btn" onClick={fetchCombined}>
            ⚡ Fetch Combined Data
          </button>
        </div>
      </div>

{/* USERS SERVICE */}
<section className="section">
  <h2>🧍 Users Service</h2>
  <button
    className={users.length === 0 ? "pulse-btn" : ""}
    onClick={fetchUsers}
  >
    Fetch Users
  </button>
  {users.length > 0 && (
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
        </tr>
      </thead>
      <tbody>
        {users.map((u) => (
          <tr key={u.id}>
            <td>{u.id}</td>
            <td>{u.name}</td>
            <td>{u.email}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</section>

{/* ORDERS SERVICE */}
<section className="section">
  <h2>📦 Orders Service</h2>
  <button
    className={orders.length === 0 ? "pulse-btn" : ""}
    onClick={fetchOrders}
  >
    Fetch Orders
  </button>
  {orders.length > 0 && (
    <table>
      <thead>
        <tr>
          <th>Order ID</th>
          <th>User ID</th>
          <th>Item</th>
          <th>Price</th>
        </tr>
      </thead>
      <tbody>
        {orders.map((o) => (
          <tr key={o.order_id}>
            <td>{o.order_id}</td>
            <td>{o.user_id}</td>
            <td>{o.item}</td>
            <td>${o.price}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )}
</section>


      {/* COMBINED RESULT SECTION */}
      {combined && (
        <section className="section">
          <h2>🧩 Combined Data</h2>
          <h3>👤 User Info</h3>
          <pre>{JSON.stringify(combined.user, null, 2)}</pre>

          <h3>🧾 Orders</h3>
          <table>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Item</th>
                <th>Price</th>
              </tr>
            </thead>
            <tbody>
              {combined.orders.map((o) => (
                <tr key={o.order_id}>
                  <td>{o.order_id}</td>
                  <td>{o.item}</td>
                  <td>${o.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}

export default App;
