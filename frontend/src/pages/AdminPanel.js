import React, { useState, useEffect } from 'react';
import api from '../services/api';
import '../App.css';

const AdminPanel = () => {
  const [sweets, setSweets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingSweet, setEditingSweet] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: ''
  });

  useEffect(() => {
    fetchSweets();
  }, []);

  const fetchSweets = async () => {
    try {
      setLoading(true);
      const response = await api.get('/sweets');
      setSweets(response.data);
    } catch (error) {
      setError('Failed to fetch sweets');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      if (editingSweet) {
        await api.put(`/sweets/${editingSweet._id}`, formData);
        setSuccess('Sweet updated successfully!');
      } else {
        await api.post('/sweets', formData);
        setSuccess('Sweet added successfully!');
      }
      resetForm();
      fetchSweets();
    } catch (error) {
      setError(error.response?.data?.message || 'Operation failed');
    }
  };

  const handleEdit = (sweet) => {
    setEditingSweet(sweet);
    setFormData({
      name: sweet.name,
      category: sweet.category,
      price: sweet.price.toString(),
      quantity: sweet.quantity.toString()
    });
    setShowForm(true);
  };

  const handleDelete = async (sweetId) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) {
      return;
    }

    try {
      await api.delete(`/sweets/${sweetId}`);
      setSuccess('Sweet deleted successfully!');
      fetchSweets();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete sweet');
    }
  };

  const handleRestock = async (sweetId) => {
    const quantity = prompt('Enter quantity to add:');
    if (!quantity || isNaN(quantity) || parseInt(quantity) <= 0) {
      return;
    }

    try {
      await api.post(`/sweets/${sweetId}/restock`, { quantity: parseInt(quantity) });
      setSuccess('Sweet restocked successfully!');
      fetchSweets();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to restock sweet');
    }
  };

  const resetForm = () => {
    setFormData({ name: '', category: '', price: '', quantity: '' });
    setEditingSweet(null);
    setShowForm(false);
  };

  if (loading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1 style={{ color: 'white', marginBottom: '20px' }}>Admin Panel</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Manage Sweets</h2>
          <button
            className="btn btn-primary"
            onClick={() => {
              resetForm();
              setShowForm(!showForm);
            }}
          >
            {showForm ? 'Cancel' : 'Add New Sweet'}
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '20px', background: '#f8f9fa', borderRadius: '8px' }}>
            <h3>{editingSweet ? 'Edit Sweet' : 'Add New Sweet'}</h3>
            <div className="form-group">
              <label>Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Category</label>
              <input
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
              />
            </div>
            <div className="form-group">
              <label>Price</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleInputChange}
                required
                min="0"
                step="0.01"
              />
            </div>
            <div className="form-group">
              <label>Quantity</label>
              <input
                type="number"
                name="quantity"
                value={formData.quantity}
                onChange={handleInputChange}
                required
                min="0"
              />
            </div>
            <button type="submit" className="btn btn-primary">
              {editingSweet ? 'Update Sweet' : 'Add Sweet'}
            </button>
          </form>
        )}
      </div>

      <div className="sweet-grid">
        {sweets.map(sweet => (
          <div key={sweet._id} className="sweet-card">
            <h3>{sweet.name}</h3>
            <div className="category">{sweet.category}</div>
            <div className="price">${sweet.price.toFixed(2)}</div>
            <div className="quantity">In Stock: {sweet.quantity}</div>
            <div className="sweet-actions">
              <button
                className="btn btn-secondary"
                onClick={() => handleEdit(sweet)}
              >
                Edit
              </button>
              <button
                className="btn btn-success"
                onClick={() => handleRestock(sweet._id)}
              >
                Restock
              </button>
              <button
                className="btn btn-danger"
                onClick={() => handleDelete(sweet._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminPanel;

