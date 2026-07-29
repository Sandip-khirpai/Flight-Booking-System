import React, { useState, useEffect } from 'react';
import { differenceInSeconds, parseISO } from 'date-fns';

export default function DealCard({ deal, onBook }) {
  const [timeLeft, setTimeLeft] = useState('');
  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const validUntilDate = parseISO(deal.validUntil);
      const now = new Date();
      const diff = differenceInSeconds(validUntilDate, now);

      if (diff <= 0) {
        setTimeLeft('Expired');
        setIsExpired(true);
        return;
      }

      const h = Math.floor(diff / 3600);
      const m = Math.floor((diff % 3600) / 60);
      const s = diff % 60;
      setTimeLeft(
        `${h.toString().padStart(2, '0')}h ${m.toString().padStart(2, '0')}m ${s.toString().padStart(2, '0')}s`
      );
    };

    calculateTimeLeft();
    const timerId = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timerId);
  }, [deal.validUntil]);

  return (
    <div className="deal-card">
      <div className="deal-header">
        <span className="deal-cost">${deal.cost}</span>
        {!isExpired && <span className="deal-timer">Ends in: {timeLeft}</span>}
        {isExpired && <span className="deal-timer" style={{color: 'var(--text-muted)'}}>Expired</span>}
      </div>

      <div className="flight-route mb-4">
        <span>{deal.departureCity}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="flight-icon">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 4-3 3-3.2-.8c-.4-.1-.8.2-1 .6L1 16l4 1.5L6.5 21.5l1.2-.8c.4-.2.7-.6.6-1l-.8-3.2 3-3 4 6c.2.3.6.5 1 .3l1.2-.7c.4-.2.7-.6.6-1.1z"/>
        </svg>
        <span>{deal.arrivalCity}</span>
      </div>

      <button className="btn mt-auto" onClick={onBook} disabled={isExpired}>
        {isExpired ? 'Deal Ended' : 'Book Now'}
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
      </button>
    </div>
  );
}
