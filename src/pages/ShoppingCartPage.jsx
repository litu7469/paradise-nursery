// src/pages/ShoppingCartPage.jsx
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import CartItemCard from '../components/CartItemCard';
import './ShoppingCartPage.css';

const ShoppingCartPage = () => {
  const navigate = useNavigate();
  const { items, totalQuantity, totalCost } = useSelector(state => state.cart);

  const handleCheckout = () => {
    alert(`Thank you for your purchase!\n\nTotal Items: ${totalQuantity}\nTotal Amount: $${totalCost.toFixed(2)}\n\nYour order will be processed soon.`);
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  return (
    <div className="shopping-cart-page">
      <Header />
      
      <div className="cart-container">
        <h1 className="cart-title">Shopping Cart</h1>
        
        {items.length === 0 ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">🛒</div>
            <h2>Your cart is empty</h2>
            <p>Add some beautiful plants to your cart to get started!</p>
            <button 
              className="continue-shopping-btn"
              onClick={handleContinueShopping}
            >
              Browse Plants
            </button>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map(item => (
                <CartItemCard key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span className="summary-label">Total Plants:</span>
                <span className="summary-value">{totalQuantity}</span>
              </div>
              <div className="summary-row total-row">
                <span className="summary-label">Total Cost:</span>
                <span className="summary-value">${totalCost.toFixed(2)}</span>
              </div>
              
              <div className="cart-actions">
                <button 
                  className="continue-shopping-btn secondary"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </button>
                <button 
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Checkout
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShoppingCartPage;