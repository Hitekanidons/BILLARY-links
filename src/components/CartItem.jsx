// src/components/CartItem.jsx
import './CartItem.css';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  return (
    <div className="cart-item">
      <div className="cart-item-img">
        <img src={item.image} alt={item.name} />
      </div>
      <div className="cart-item-details">
        <h4>{item.name}</h4>
        <p className="item-price">R{item.price.toFixed(2)}</p>
        <div className="quantity-controls">
          <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>-</button>
          <span>{item.quantity}</span>
          <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>+</button>
        </div>
      </div>
      <div className="cart-item-total">
        <p>R{(item.price * item.quantity).toFixed(2)}</p>
        <button className="remove-btn" onClick={() => onRemove(item.id)}>Remove</button>
      </div>
    </div>
  );
};

export default CartItem;