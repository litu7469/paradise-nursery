// src/components/PlantCard.jsx
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';
import './PlantCard.css';

const PlantCard = ({ plant }) => {
  const dispatch = useDispatch();
  
  // Check if this plant is already in the cart
  const isInCart = useSelector(state => 
    state.cart.items.some(item => item.id === plant.id)
  );

  const handleAddToCart = () => {
    dispatch(addToCart(plant));
  };

  // Handle image loading errors
  const handleImageError = (e) => {
    e.target.src = `https://via.placeholder.com/400x400/2d6a4f/ffffff?text=${encodeURIComponent(plant.name)}`;
  };

  return (
    <div className="plant-card">
      <img 
        src={plant.image} 
        alt={plant.name} 
        className="plant-image"
        onError={handleImageError}
      />
      <div className="plant-info">
        <h3 className="plant-name">{plant.name}</h3>
        <p className="plant-price">${plant.price.toFixed(2)}</p>
        <p className="plant-description">{plant.description}</p>
        <button 
          className={`add-to-cart-btn ${isInCart ? 'disabled' : ''}`}
          onClick={handleAddToCart}
          disabled={isInCart}
        >
          {isInCart ? 'Added to Cart' : 'Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default PlantCard;