// src/pages/Cart.jsx
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import CartItem from '../components/CartItem';

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();
  const total = getCartTotal();

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
        <h2>Your cart is empty</h2>
        <p style={{ margin: '20px 0' }}>Discover timeless pieces from our collection.</p>
        <Link to="/products" className="btn-primary">Explore Products</Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ margin: '48px auto' }}>
      <h2 className="section-title">Shopping Cart</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cartItems.map(item => (
            <CartItem 
              key={item.id} 
              item={item} 
              onUpdateQuantity={updateQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </div>
        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row"><span>Subtotal</span><span>R{total.toFixed(2)}</span></div>
          <div className="summary-row total"><span>Total</span><span>R{total.toFixed(2)}</span></div>
          <Link to="/checkout" className="btn-primary" style={{ width: '100%', textAlign: 'center' }}>Proceed to Checkout</Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;