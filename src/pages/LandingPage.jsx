// src/pages/LandingPage.jsx
import { useNavigate } from 'react-router-dom';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate('/products');
  };

  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="landing-header">
          <h1 className="landing-title">
            <span className="logo-icon">🌿</span>
            Paradise Nursery
          </h1>
          <p className="landing-subtitle">Where Green Meets Serenity</p>
        </div>

        <div className="landing-description">
          <h2>Welcome to Paradise Nursery</h2>
          <p>
            At Paradise Nursery, we are passionate about bringing nature closer to you. 
            Our carefully curated collection of houseplants features everything from 
            air-purifying wonders to low-maintenance beauties, perfect for both seasoned 
            plant enthusiasts and beginners alike.
          </p>
          <p>
            Each plant is selected for its quality, beauty, and ability to thrive in 
            your home. Whether you're looking to create a green oasis, improve your 
            indoor air quality, or simply add a touch of natural elegance to your space, 
            we have the perfect plant waiting for you.
          </p>
          <p>
            Discover our collection and start your journey to a greener, more beautiful home today.
          </p>
        </div>

        <button 
          className="get-started-btn"
          onClick={handleGetStarted}
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default LandingPage;