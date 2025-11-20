// src/components/Header.jsx
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import './Header.css';

const Header = () => {
  // Get total quantity from Redux store
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/products" className="logo-section">
          <div className="logo">🌿</div>
          <div>
            <h1 className="company-name">Paradise Nursery</h1>
            <p className="tagline">Where Green Meets Serenity</p>
          </div>
        </Link>

        <Link to="/cart" className="cart-icon-container">
          <span className="cart-icon">🛒</span>
          {totalQuantity > 0 && (
            <span className="cart-badge">{totalQuantity}</span>
          )}
        </Link>
      </div>
    </header>
  );
};

export default Header;