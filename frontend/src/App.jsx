import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './components/Home';
import AdminPanel from './components/AdminPanel';
import MyBookings from './components/MyBookings';
import './index.css';

function Nav() {
  const location = useLocation();
  return (
    <header className="header">
      <Link to="/" className="logo">
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.2-1.1.6L3 8l6 4-3 3-3.2-.8c-.4-.1-.8.2-1 .6L1 16l4 1.5L6.5 21.5l1.2-.8c.4-.2.7-.6.6-1l-.8-3.2 3-3 4 6c.2.3.6.5 1 .3l1.2-.7c.4-.2.7-.6.6-1.1z"/>
        </svg>
        BookMyFlight
      </Link>
      <nav className="nav-links">
        <Link to="/" className={location.pathname === '/' ? 'active' : ''}>Flights</Link>
        <Link to="/my-bookings" className={location.pathname === '/my-bookings' ? 'active' : ''}>My Bookings</Link>
        <Link to="/admin" className={location.pathname === '/admin' ? 'active' : ''}>Admin Console</Link>
      </nav>
    </header>
  );
}

function App() {
  return (
    <Router>
      <Nav />
      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/my-bookings" element={<MyBookings />} />
          <Route path="/admin" element={<AdminPanel />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
