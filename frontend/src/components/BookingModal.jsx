import React, { useState } from 'react';
import axios from 'axios';

export default function BookingModal({ deal, onClose }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await axios.post(`http://localhost:8081/api/customer/book/${deal.id}`, { phoneNumber: phone });
      setSuccess(true);
      setLoading(false);
    } catch (err) {
      setError(err.response?.data || 'An error occurred during booking. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        {success ? (
          <div className="text-center">
            <div className="mb-4 text-secondary">
              <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{margin: '0 auto'}}>
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
            </div>
            <h2>Booking Confirmed!</h2>
            <p className="text-muted mb-4">You have successfully booked your flight to {deal.arrivalCity}. We have tied your booking to {phone}.</p>
            <button className="btn w-full" onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <div className="flex justify-between items-center mb-4">
              <h2>Book Flight</h2>
              <button className="btn-secondary" style={{padding: '0.5rem', borderRadius: '50%'}} onClick={onClose}>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
              </button>
            </div>
            
            <p className="mb-4">
              You are about to book a flight from <strong>{deal.departureCity}</strong> to <strong>{deal.arrivalCity}</strong> for <strong>${deal.cost}</strong>.
            </p>

            {error && <div className="text-danger mb-4 text-sm">{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="form-control" 
                  placeholder="e.g. +1 234 567 890" 
                  value={phone} 
                  onChange={e => setPhone(e.target.value)} 
                  required 
                />
              </div>
              <div className="flex gap-4 mt-8">
                <button type="button" className="btn btn-secondary flex-1" onClick={onClose}>Cancel</button>
                <button type="submit" className="btn flex-1" disabled={loading || !phone}>
                  {loading ? <div className="spinner" style={{width: '20px', height: '20px', borderWidth: '2px'}}></div> : 'Confirm Booking'}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
