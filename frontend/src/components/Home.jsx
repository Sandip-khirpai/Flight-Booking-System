import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DealCard from './DealCard';
import BookingModal from './BookingModal';

export default function Home() {
  const [deals, setDeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedDeal, setSelectedDeal] = useState(null);

  useEffect(() => {
    fetchDeals();
  }, []);

  const fetchDeals = async () => {
    try {
      const response = await axios.get('http://localhost:8081/api/customer/deals');
      setDeals(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load deals. Please try again later.');
      setLoading(false);
    }
  };

  const handleBookClick = (deal) => {
    setSelectedDeal(deal);
  };

  const closeModal = () => {
    setSelectedDeal(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center mt-8">
        <div className="spinner"></div>
        <span className="ml-4">Loading exclusive deals...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center mt-8 text-danger">
        <h3>Oops!</h3>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="text-center mb-4">
        <h1>Exclusive Flight Deals</h1>
        <p className="text-muted">Discover limited-time offers and book your next adventure today.</p>
      </div>

      {deals.length === 0 ? (
        <div className="text-center mt-8 text-muted">
          <p>No special deals available right now. Check back later!</p>
        </div>
      ) : (
        <div className="deals-grid">
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} onBook={() => handleBookClick(deal)} />
          ))}
        </div>
      )}

      {selectedDeal && (
        <BookingModal deal={selectedDeal} onClose={closeModal} />
      )}
    </div>
  );
}
