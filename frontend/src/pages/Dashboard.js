import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../App.css';

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchName, setSearchName] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  useEffect(() => {
    fetchSweets();
  }, []);

  useEffect(() => {
    filterSweets();
  }, [sweets, searchName, searchCategory, minPrice, maxPrice]);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await api.get('/sweets');
      setSweets(response.data);
      setFilteredSweets(response.data);
    } catch (error) {
      setError('Failed to fetch sweets');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const filterSweets = () => {
    let filtered = [...sweets];

    if (searchName) {
      filtered = filtered.filter(sweet =>
        sweet.name.toLowerCase().includes(searchName.toLowerCase())
      );
    }

    if (searchCategory) {
      filtered = filtered.filter(sweet =>
        sweet.category.toLowerCase().includes(searchCategory.toLowerCase())
      );
    }

    if (minPrice) {
      filtered = filtered.filter(sweet => sweet.price >= parseFloat(minPrice));
    }

    if (maxPrice) {
      filtered = filtered.filter(sweet => sweet.price <= parseFloat(maxPrice));
    }

    setFilteredSweets(filtered);
  };

  const handlePurchase = async (sweetId) => {
    try {
      const response = await api.post(`/sweets/${sweetId}/purchase`);
      // Update the sweet in the list
      setSweets(sweets.map(sweet =>
        sweet._id === sweetId ? response.data : sweet
      ));
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to purchase sweet');
    }
  };

  const categories = [...new Set(sweets.map(sweet => sweet.category))];

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '20px' }}>Sweet Shop Dashboard</h1>
      
      {error && <div className="alert alert-error">{error}</div>}

      <div className="card">
        <h2 style={{ marginBottom: '20px' }}>Search & Filter</h2>
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchName}
            onChange={(e) => setSearchName(e.target.value)}
          />
          <select
            value={searchCategory}
            onChange={(e) => setSearchCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <input
            type="number"
            placeholder="Min Price"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            min="0"
            step="0.01"
          />
          <input
            type="number"
            placeholder="Max Price"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>
      </div>

      <div className="sweet-grid">
        {filteredSweets.length === 0 ? (
          <div className="card">
            <p>No sweets found matching your criteria.</p>
          </div>
        ) : (
          filteredSweets.map(sweet => (
            <div key={sweet._id} className="sweet-card">
              <h3>{sweet.name}</h3>
              <div className="category">{sweet.category}</div>
              <div className="price">${sweet.price.toFixed(2)}</div>
              <div className={`quantity ${sweet.quantity === 0 ? 'out-of-stock' : ''}`}>
                {sweet.quantity === 0 ? 'Out of Stock' : `In Stock: ${sweet.quantity}`}
              </div>
              <div className="sweet-actions">
                <button
                  className="btn btn-primary"
                  onClick={() => handlePurchase(sweet._id)}
                  disabled={sweet.quantity === 0}
                >
                  Purchase
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;

