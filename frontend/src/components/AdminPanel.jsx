import React, { useState, useEffect } from 'react';
import axios from 'axios';

const formatDateTime = (isoString) => {
  if (!isoString) return '';
  const d = new Date(isoString);
  const datePart = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const timePart = d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  return `${datePart} at ${timePart}`;
};

export default function AdminPanel() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    departureCity: '',
    arrivalCity: '',
    cost: '',
    validUntil: ''
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/admin/deals');
      setDeals(response.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`http://localhost:8081/api/admin/deals/${editingId}`, formData);
      } else {
        await axios.post('http://localhost:8081/api/admin/deals', formData);
      }
      setFormData({ departureCity: '', arrivalCity: '', cost: '', validUntil: '' });
      setEditingId(null);
      fetchDeals();
    } catch (err) {
      console.error(err);
      alert('Error saving deal');
    }
  };

  const editDeal = (deal) => {
    setFormData({
      departureCity: deal.departureCity,
      arrivalCity: deal.arrivalCity,
      cost: deal.cost,
      validUntil: deal.validUntil.slice(0, 16) // Format for datetime-local input
    });
    setEditingId(deal.id);
  };

  const deleteDeal = async (id) => {
    if(window.confirm('Delete this deal?')) {
      try {
        await axios.delete(`http://localhost:8081/api/admin/deals/${id}`);
        fetchDeals();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div>
      <h1 className="mb-8">Admin Dashboard - Manage Deals</h1>
      
      <div className="deal-card" style={{maxWidth: '600px', margin: '0 auto', display: 'block'}}>
        <h2 className="mb-4">{editingId ? 'Update Deal' : 'Create New Deal'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="flex gap-4">
            <div className="form-group flex-1">
              <label>Departure City</label>
              <input type="text" name="departureCity" className="form-control" value={formData.departureCity} onChange={handleInputChange} required />
            </div>
            <div className="form-group flex-1">
              <label>Arrival City</label>
              <input type="text" name="arrivalCity" className="form-control" value={formData.arrivalCity} onChange={handleInputChange} required />
            </div>
          </div>
          
          <div className="flex gap-4 mt-2">
            <div className="form-group flex-1">
              <label>Cost ($)</label>
              <input type="number" step="0.01" name="cost" className="form-control" value={formData.cost} onChange={handleInputChange} required />
            </div>
            <div className="form-group flex-1">
              <label>Valid Until</label>
              <input type="datetime-local" name="validUntil" className="form-control" value={formData.validUntil} onChange={handleInputChange} required />
            </div>
          </div>

          <div className="flex gap-4 mt-4">
            {editingId && (
              <button type="button" className="btn btn-secondary flex-1" onClick={() => { setEditingId(null); setFormData({departureCity: '', arrivalCity: '', cost: '', validUntil: ''}); }}>Cancel</button>
            )}
            <button type="submit" className="btn flex-1">
              {editingId ? 'Update Deal' : 'Create Deal'}
            </button>
          </div>
        </form>
      </div>

      <div className="admin-table-container">
        {loading ? (
          <div className="p-8 text-center text-muted">Loading deals...</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Route</th>
                <th>Cost</th>
                <th>Valid Until</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {deals.map(deal => (
                <tr key={deal.id}>
                  <td>{deal.id}</td>
                  <td><strong>{deal.departureCity}</strong> to <strong>{deal.arrivalCity}</strong></td>
                  <td className="text-secondary font-bold">${deal.cost}</td>
                  <td>{formatDateTime(deal.validUntil)}</td>
                  <td>
                    <div className="flex justify-center gap-4">
                      <button className="btn btn-secondary" style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem'}} onClick={() => editDeal(deal)}>Edit</button>
                      <button className="btn btn-danger" style={{padding: '0.4rem 0.8rem', fontSize: '0.8rem'}} onClick={() => deleteDeal(deal.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {deals.length === 0 && (
                <tr><td colSpan="5" className="text-center text-muted">No deals found. Create one above.</td></tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
