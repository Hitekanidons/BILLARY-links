// src/pages/Checkout.jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';  // added Link import
import { useCart } from '../context/CartContext';

const Checkout = () => {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const [form, setForm] = useState({ fullName: '', email: '', address: '', phone: '' });
  const [showToast, setShowToast] = useState(false);
  const navigate = useNavigate();
  const total = getCartTotal();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const { fullName, email, address, phone } = form;
    if (!fullName || !email.includes('@') || !address || !phone) {
      alert('Please fill all fields correctly.');
      return;
    }
    if (cartItems.length === 0) {
      alert('Your cart is empty.');
      return;
    }
    // success & clear
    clearCart();
    setForm({ fullName: '', email: '', address: '', phone: '' });
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    // optional redirect after popup
    setTimeout(() => navigate('/'), 2000);
  };

  if (cartItems.length === 0 && !showToast) {
    return (
      <div className="container" style={{ padding: '80px', textAlign: 'center' }}>
        <h3>No items to checkout</h3>
        <Link to="/products" className="btn-primary">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ margin: '48px auto' }}>
      <h2 className="section-title">Checkout</h2>
      <div className="checkout-grid">
        <form onSubmit={handlePlaceOrder} className="checkout-form">
          <input name="fullName" placeholder="Full Name" value={form.fullName} onChange={handleChange} required />
          <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} required />
          <input name="phone" placeholder="Phone Number" value={form.phone} onChange={handleChange} required />
          <button type="submit" className="btn-primary">Place Order</button>
        </form>
        <div className="order-summary">
          <h3>Order Summary</h3>
          {cartItems.map(item => (
            <div key={item.id} className="summary-item">
              <span>{item.name} × {item.quantity}</span>
              <span>R{(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div className="total-row">
            <strong>Total: R{total.toFixed(2)}</strong>
          </div>
        </div>
      </div>
      {showToast && <div className="toast">✨ Order placed successfully! Thank you.</div>}
    </div>
  );
};

export default Checkout;