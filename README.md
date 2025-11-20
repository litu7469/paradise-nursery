# Paradise Nursery Shopping Application

## Project Description
Paradise Nursery is a front-end e-commerce application built with React that allows users to browse and purchase houseplants. The application features a shopping cart system with full state management using Redux Toolkit.

## Features
- **Landing Page**: Welcoming homepage with company information
- **Product Listing Page**: Browse plants organized by categories (Air Purifying, Low Maintenance, Aromatic, Decorative, Medicinal)
- **Shopping Cart**: Full cart functionality with add, remove, increment, and decrement features
- **Real-time Updates**: Cart icon displays current item count
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Technologies Used
- React 18
- Redux Toolkit (State Management)
- React Router DOM (Navigation)
- Vite (Build Tool)
- CSS3 (Styling)

## Installation Instructions

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Steps to Run Locally

1. Clone or download the repository

2. Navigate to project directory:
```bash
cd paradise-nursery
```

3. Install dependencies:
```bash
npm install
```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and visit:
```
http://localhost:5173
```

## Project Structure
```
paradise-nursery/
├── src/
│   ├── components/          # Reusable components
│   │   ├── Header.jsx
│   │   ├── PlantCard.jsx
│   │   └── CartItemCard.jsx
│   ├── pages/              # Page components
│   │   ├── LandingPage.jsx
│   │   ├── ProductListingPage.jsx
│   │   └── ShoppingCartPage.jsx
│   ├── redux/              # State management
│   │   ├── store.js
│   │   └── cartSlice.js
│   ├── data/               # Application data
│   │   └── plantsData.js
│   └── App.jsx             # Main app component
├── public/
├── package.json
└── README.md
```

## Functionality

### Shopping Cart Features
- Add plants to cart with single click
- View all cart items with thumbnails
- Adjust quantities