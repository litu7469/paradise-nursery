// src/components/CartItemCard.jsx
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../redux/cartSlice';
import './CartItemCard.css';

const CartItemCard = ({ item }) => {
  const dispatch = useDispatch();

  const handleIncrement = () => {
    dispatch(incrementQuantity(item.id));
  };

  const handleDecrement = () => {
    dispatch(decrementQuantity(item.id));
  };

  const handleRemove = () => {
    dispatch(removeFromCart(item.id));
  };

  return (
    <div className="cart-item-card">
      <img 
        src={item.image} 
        alt={item.name} 
        className="cart-item-image"
      />
      
      <div className="cart-item-details">
        <h3 className="cart-item-name">{item.name}</h3>
        <p className="cart-item-price">Unit Price: ${item.price.toFixed(2)}</p>
      </div>

      <div className="cart-item-controls">
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={handleDecrement}
          >
            -
          </button>
          <span className="quantity-display">{item.quantity}</span>
          <button 
            className="quantity-btn"
            onClick={handleIncrement}
          >
            +
          </button>
        </div>
        <p className="cart-item-subtotal">
          Subtotal: ${item.subtotal.toFixed(2)}
        </p>
      </div>

      <button 
        className="remove-btn"
        onClick={handleRemove}
        title="Remove item"
      >
        🗑️
      </button>
    </div>
  );
};

export default CartItemCard;