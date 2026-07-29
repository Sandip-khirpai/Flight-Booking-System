import React, { useState } from 'react';

const MyBookings = () => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!phoneNumber.trim()) {
      setError('Please enter a phone number');
      return;
    }

    setLoading(true);
    setError('');
    setSearched(true);
    
    try {
      console.log(`Attempting to fetch bookings for phone number: ${phoneNumber}`);
      const response = await fetch(`/api/customer/bookings?phoneNumber=${encodeURIComponent(phoneNumber)}`);
      
      console.log("Received response with status:", response.status, response.statusText);
      
      if (!response.ok) {
        const errText = await response.text();
        console.error("Backend error response:", errText);
        throw new Error('Failed to fetch bookings. Ensure your phone number is correct.');
      }
      
      const data = await response.json();
      console.log("Successfully retrieved data:", data);
      setBookings(data);
    } catch (err) {
      console.error("Error encountered during fetch:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="my-bookings">
      <h2 className="no-print">My Bookings</h2>
      
      <form onSubmit={handleSearch} className="booking-search-form no-print">
        <div className="form-group">
          <label htmlFor="phoneNumber">Enter your Phone Number to find your bookings</label>
          <input
            type="tel"
            id="phoneNumber"
            className="form-control"
            placeholder="e.g. 123-456-7890"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? 'Searching...' : 'Search Bookings'}
        </button>
      </form>

      {error && <div className="error-message no-print mt-4" style={{ color: 'var(--danger)' }}>{error}</div>}

      {searched && !loading && bookings.length === 0 && !error && (
        <div className="no-bookings no-print mt-4 text-muted">
          <p>No bookings found for {phoneNumber}.</p>
        </div>
      )}

      {bookings.length > 0 && (
        <div className="bookings-list mt-8">
          {bookings.map((booking) => (
            <div key={booking.id} className="booking-ticket">
              <div className="ticket-header">
                <h3>Boarding Pass</h3>
                <span className="booking-id">Booking #{booking.id}</span>
              </div>
              <div className="ticket-body">
                <div className="ticket-route">
                  <div className="city">
                    <span className="label">From</span>
                    <span className="value">{booking.specialDeal.departureCity}</span>
                  </div>
                  <div className="flight-icon">✈️</div>
                  <div className="city">
                    <span className="label">To</span>
                    <span className="value">{booking.specialDeal.arrivalCity}</span>
                  </div>
                </div>
                <div className="ticket-details mt-4">
                  <div className="detail">
                    <span className="label">Passenger Phone</span>
                    <span className="value">{booking.phoneNumber}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Price Paid</span>
                    <span className="value">${parseFloat(booking.specialDeal.cost).toFixed(2)}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Booked On</span>
                    <span className="value">{new Date(booking.bookingTime).toLocaleString()}</span>
                  </div>
                </div>
              </div>
              <div className="ticket-barcode">
                {/* Fake barcode for aesthetics */}
                <div className="barcode-bars"></div>
                <span className="barcode-number">{booking.id}98273{booking.specialDeal.id}</span>
              </div>
              <div className="ticket-actions no-print mt-4">
                <button title="Print this ticket" onClick={handlePrint} className="btn btn-secondary print-btn">
                  Print/Download Ticket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
