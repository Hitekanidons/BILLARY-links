// src/components/ProductCard.jsx
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <div className="card-image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>
      <div className="card-info">
        <h4>{product.name}</h4>
        <p className="category">{product.category}</p>
        <p className="price">R{product.price.toFixed(2)}</p>
        <button 
          className="btn-add" 
          onClick={() => addToCart(product, 1)}
        >
          ADD TO CART
        </button>
      </div>
    </div>
  );
};

export default ProductCard;