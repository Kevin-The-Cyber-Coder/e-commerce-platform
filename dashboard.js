import { useState, useEffect } from 'react';
import axios from 'axios';

function Dashboard() {
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) window.location.href = '/auth';
    axios.get('http://localhost:5000/cart', { headers: { Authorization: `Bearer ${token}` } }).then(res => setCart(res.data));
  }, []);

  return (
    <div>
      <h1>Dashboard</h1>
      <h2>Your Cart</h2>
      {cart.items.map(item => (
        <div key={item.productId._id}>
          <img src={item.productId.imageUrl} alt={item.productId.name} width="100" />
          <p>{item.productId.name} - Qty: {item.quantity} - ${item.productId.price * item.quantity}</p>
        </div>
      ))}
      <p>Total: ${cart.items.reduce((sum, i) => sum + i.productId.price * i.quantity, 0)}</p>
    </div>
  );
}
export default Dashboard;