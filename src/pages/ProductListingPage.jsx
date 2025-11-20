// src/pages/ProductListingPage.jsx
import Header from '../components/Header';
import PlantCard from '../components/PlantCard';
import { plantsData, categories } from '../data/plantsData';
import './ProductListingPage.css';

const ProductListingPage = () => {
  // Group plants by category
  const getPlantsByCategory = (category) => {
    return plantsData.filter(plant => plant.category.includes(category));
  };

  return (
    <div className="product-listing-page">
      <Header />
      
      <div className="page-container">
        <div className="page-intro">
          <h1>Our Plant Collection</h1>
          <p>Explore our carefully curated selection of beautiful houseplants</p>
        </div>

        {categories.map(category => {
          const categoryPlants = getPlantsByCategory(category);
          
          return (
            <div key={category} className="category-section">
              <h2 className="category-title">{category} Plants</h2>
              <div className="plants-grid">
                {categoryPlants.map(plant => (
                  <PlantCard key={plant.id} plant={plant} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductListingPage;